
'use client'

import { usersApi } from "@/lib/api/users/users"
import { $Enums } from "@prisma/client"
import Link from "next/link"
import { Dispatch, SetStateAction, useEffect, useState } from "react"
import styles from "./UserJobsList.module.css"

type Job = {
    date: Date
    state?: $Enums.JobState
    id: number
    title: string
}

type UserJobsListProp = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    username: string | null | undefined
    me: boolean
    search: string
    sort: 'recent' | 'alphabetical'
}

const UserJobList = ({
    setServerError,
    username,
    me,
    search,
    sort
}: UserJobsListProp) => {
    const [userJobs, setUserJobs] = useState<Job[]>([])
    const [page, setPage] = useState(1)
    const [hasNextPage, setHasNextPage] = useState(false)
    const [empty, setEmpty] = useState(false)

    const jobState = {
        active: "Activa",
        paused: "Pausada",
        finished: "Finalizada"
    }

    useEffect(() => {
        const loadUserJobs = async () => {
            if (!username) return

            try {
                const res = await usersApi.getUserJobs(username, {
                    page,
                    search,
                    sort
                })

                if (res.ok) {
                    setUserJobs(res.data.userJobsInfo.jobs)
                    setHasNextPage(res.data.userJobsInfo.hasNextPage)
                    setEmpty(res.data.userJobsInfo.jobs.length === 0)
                    return
                }

                setServerError({ status: res.status, message: res.error })
            } catch {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            }
        }

        loadUserJobs()
    }, [username, page, search, sort, setServerError])

    useEffect(() => {
        setPage(1)
    }, [search, sort])

    return (
        <div className={styles.container}>
            {empty ? (
                <p className={styles.empty}>No hay empleos</p>
            ) : (
                <div className={styles.table}>
                    {userJobs.map(job => (
                        <div className={styles.jobRow} key={job.id}>
                            <Link
                                className={styles.jobTitle}
                                href={`/jobs/${job.id}`}
                            >
                                {job.title}
                            </Link>

                            {me && job.state && (
                                <span className={`${styles.status} ${styles[job.state]}`}>
                                    <span className={styles.statusDot} />
                                    {jobState[job.state]}
                                </span>
                            )}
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

export default UserJobList
