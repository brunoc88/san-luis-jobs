
'use client'

import UserJobList from "@/components/user/profile/UserJobsList"
import UserSavedJobsList from "@/components/user/profile/UserSavedJobsList"
import { usersApi } from "@/lib/api/users/users"
import { BasicInfo } from "@/types/user/user.info.type"
import { useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import styles from "./page.module.css"
import ServerErrorPage from "@/components/common/ServerErrorPage"

const UserProfilePage = () => {
    const { username } = useParams()
    const { data, status } = useSession()
    const router = useRouter()

    const [me, setMe] = useState(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [basicInfo, setBasicInfo] = useState<BasicInfo>()
    const [isPublic, setIsPublic] = useState<boolean>()
    const [watch, setWatch] = useState({
        userJobs: true,
        userSavedJobs: false
    })

    const [search, setSearch] = useState('')
    const [sort, setSort] = useState<'recent' | 'alphabetical'>('recent')

    useEffect(() => {
        if (status === 'loading') return

        if (status === 'unauthenticated') {
            router.replace('/')
            return
        }

        const loadUserBasicInfo = async () => {
            try {
                const res = await usersApi.getUserInfo(String(username))

                if (res.ok) {
                    setBasicInfo(res.data.user)
                    setIsPublic(res.data.user.isPublic)
                    setMe(res.data.user.username === data?.user.name)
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

        loadUserBasicInfo()
    }, [status, data, username, router])

    if (status === 'loading') {
        return <p className={styles.loading}>Cargando...</p>
    }

    if (serverError) return <ServerErrorPage message={serverError.message} />

    return (
        <main className={styles.profile}>
            {basicInfo && (
                <>
                    <header className={styles.profileHeader}>
                        <img
                            className={styles.avatar}
                            src={basicInfo.pic || '/default-avatar.png'}
                            alt="Foto de perfil"
                        />

                        <div className={styles.profileInfo}>
                            <div className={styles.usernameRow}>
                                <h1>{basicInfo.username}</h1>

                                {me && (
                                    <button
                                        type="button"
                                        className={styles.settingsButton}
                                        aria-label="Editar cuenta"
                                        title="Editar cuenta"
                                        onClick={() => router.push(`/user/${username}/edit`)}
                                    >
                                        <svg viewBox="0 0 24 24" aria-hidden="true">
                                            <path
                                                d="M9.7 2.5h4.6l.6 2.1a7.8 7.8 0 0 1 1.5.9l2.1-.6 2.3 4-1.5 1.6a7.5 7.5 0 0 1 0 1.8l1.5 1.6-2.3 4-2.1-.6a7.8 7.8 0 0 1-1.5.9l-.6 2.1H9.7l-.6-2.1a7.8 7.8 0 0 1-1.5-.9l-2.1.6-2.3-4 1.5-1.6a7.5 7.5 0 0 1 0-1.8L3.2 8.9l2.3-4 2.1.6a7.8 7.8 0 0 1 1.5-.9l.6-2.1Z"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                                strokeLinejoin="round"
                                            />
                                            <circle
                                                cx="12"
                                                cy="11.4"
                                                r="3"
                                                fill="none"
                                                stroke="currentColor"
                                                strokeWidth="1.5"
                                            />
                                        </svg>
                                    </button>
                                )}
                            </div>

                            {(isPublic || me) && (
                                <>
                                    {basicInfo.email && (
                                        <p className={styles.email}>
                                            <span aria-hidden="true">✉</span>
                                            {basicInfo.email}
                                        </p>
                                    )}

                                    {basicInfo.description && (
                                        <p className={styles.description}>
                                            {basicInfo.description}
                                        </p>
                                    )}
                                </>
                            )}
                        </div>
                    </header>

                    {!me && !isPublic ? (
                        <p className={styles.privateMessage}>
                            Este perfil es privado
                        </p>
                    ) : (
                        <>
                            <nav className={styles.tabs}>
                                <button
                                    className={watch.userJobs ? styles.activeTab : ''}
                                    onClick={() => setWatch({
                                        userJobs: true,
                                        userSavedJobs: false
                                    })}
                                >
                                    Publicaciones
                                </button>

                                {me && (
                                    <button
                                        className={watch.userSavedJobs ? styles.activeTab : ''}
                                        onClick={() => setWatch({
                                            userJobs: false,
                                            userSavedJobs: true
                                        })}
                                    >
                                        Guardados
                                    </button>
                                )}
                            </nav>

                            <section className={styles.listSection}>
                                <div className={styles.filters}>
                                    <input
                                        type="text"
                                        placeholder="Buscar..."
                                        value={search}
                                        onChange={e => setSearch(e.target.value)}
                                    />

                                    <select
                                        value={sort}
                                        onChange={e => setSort(
                                            e.target.value as 'recent' | 'alphabetical'
                                        )}
                                        aria-label="Ordenar empleos"
                                    >
                                        <option value="recent">Más recientes</option>
                                        <option value="alphabetical">Orden alfabético</option>
                                    </select>
                                </div>

                                {watch.userJobs && (
                                    <>
                                        {me && (
                                            <div className={styles.createJob}>
                                                <button onClick={() => router.push('/jobs/create')}>
                                                    Crear empleo
                                                </button>
                                            </div>
                                        )}

                                        <UserJobList
                                            setServerError={setServerError}
                                            username={String(username)}
                                            me={me}
                                            search={search}
                                            sort={sort}
                                        />
                                    </>
                                )}

                                {me && watch.userSavedJobs && (
                                    <UserSavedJobsList
                                        username={String(username)}
                                        search={search}
                                        sort={sort}
                                        setServerError={setServerError}
                                    />
                                )}
                            </section>
                        </>
                    )}
                </>
            )}
        </main>
    )
}

export default UserProfilePage
