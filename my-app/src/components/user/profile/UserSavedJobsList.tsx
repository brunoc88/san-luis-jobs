
'use client'

import { usersApi } from "@/lib/api/users/users"
import { $Enums } from "@prisma/client"
import Link from "next/link"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import styles from "./UserSavedJobsList.module.css"
import { jobsApi } from "@/lib/api/jobs/jobs"

type SavedJob = {
    id: number
    title: string
    state: $Enums.JobState
    date: Date
}

type UserSavedJobsListProps = {
    username: string
    search: string
    sort: 'recent' | 'alphabetical'
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
}

const UserSavedJobsList = ({
    username,
    search,
    sort,
    setServerError
}: UserSavedJobsListProps) => {
    const [savedJobs, setSavedJobs] = useState<SavedJob[]>([])
    const [page, setPage] = useState(1)
    const [hasNextPage, setHasNextPage] = useState(false)
    const [empty, setEmpty] = useState(false)
    const [wait, setWait] = useState<boolean>(false)

    const jobState = {
        active: "Activa",
        paused: "Pausada",
        finished: "Finalizada"
    }

    useEffect(() => {
        const loadUserSavedJobs = async () => {
            try {
                const res = await usersApi.getUserSavedJobs(username, {
                    page,
                    search,
                    sort
                })

                if (res.ok) {
                    setSavedJobs(res.data.savedJobsInfo.jobs)
                    setHasNextPage(res.data.savedJobsInfo.hasNextPage)
                    setEmpty(res.data.savedJobsInfo.jobs.length === 0)
                    return
                }
                setServerError({ status: res.status, message: res.error })
            } catch (error) {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            }
        }

        loadUserSavedJobs()
    }, [username, page, search, sort])

    useEffect(() => {
        setPage(1)
    }, [search, sort])

    const handleUnsaveJob = async (id: number) => {
        try {
            setWait(true)
            const res = await jobsApi.unSaveJob(id)
            if (res.ok) {
                setSavedJobs(prev => {
                    const updated = prev.filter(job => job.id !== id)
                    setEmpty(updated.length === 0)
                    return updated
                })
                return
            }
            setServerError({status:res.status, message:res.error})
        } catch (error) {
            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        } finally {
            setWait(false)
        }
    }
    return (
        <div className={styles.container}>
            {empty ? (
                <p className={styles.empty}>No hay empleos guardados</p>
            ) : (
                <div className={styles.table}>
                    {savedJobs.map(job => (
                        <div className={styles.jobRow} key={job.id}>
                            <Link
                                className={styles.jobTitle}
                                href={`/jobs/${job.id}`}
                            >
                                {job.title}
                            </Link>

                            <span className={`${styles.status} ${styles[job.state]}`}>
                                <span className={styles.statusDot} />
                                {jobState[job.state]}
                            </span>

                            <button
                                type="button"
                                className={styles.bookmark}
                                aria-label="Quitar de guardados"
                                title="Quitar de guardados"
                                onClick={() => handleUnsaveJob(job.id)}
                            >
                                <svg viewBox="0 0 24 24" aria-hidden="true">
                                    <path d="M6 3.5A1.5 1.5 0 0 1 7.5 2h9A1.5 1.5 0 0 1 18 3.5V22l-6-4-6 4V3.5Z" />
                                </svg>
                            </button>
                        </div>
                    ))}
                </div>
            )}

            <div className={styles.pagination}>
                <button
                    disabled={page === 1}
                    onClick={() => setPage(prev => prev - 1)}
                >
                    Anterior
                </button>

                <span>Página {page}</span>

                <button
                    disabled={!hasNextPage}
                    onClick={() => setPage(prev => prev + 1)}
                >
                    Siguiente
                </button>
            </div>
        </div>
    )
}

export default UserSavedJobsList
