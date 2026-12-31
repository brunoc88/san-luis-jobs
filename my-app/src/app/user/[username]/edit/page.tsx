'use client'

import ServerErrorPage from "@/components/common/ServerErrorPage"
import ChangeAccountPrivacy from "@/components/user/profile/edit/ChangeAccountPrivacy"
import ChangeEmail from "@/components/user/profile/edit/ChangeEmail"
import ChangePassword from "@/components/user/profile/edit/ChangePassword"
import ChangeUsername from "@/components/user/profile/edit/ChangeUsername"
import SuspendAccount from "@/components/user/profile/edit/SuspendAccount"
import UploadCv from "@/components/user/profile/edit/UploadCv"
import UploadPicProfile from "@/components/user/profile/edit/uploadPicProfile"
import { signOut, useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import styles from './EditProfilePage.module.css'
import ChangeDescriptionForm from "@/components/user/profile/edit/ChangeDescription"
import { usersApi } from "@/lib/api/users/users"

export type EditAction =
    | 'username'
    | 'password'
    | 'email'
    | 'picture'
    | 'privacy'
    | 'delete'
    | 'cv'
    | 'pic'
    | 'description'
    | null

const EditProfilePage = () => {
    const { data, status, update } = useSession()
    const router = useRouter()
    const { username } = useParams()
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [action, setAction] = useState<EditAction>(null)
    const [message, setMessage] = useState<string>()
    const [sending, setSending] = useState<boolean>()

    useEffect(() => {
        if (status === 'loading') return

        if (status === 'unauthenticated') {
            router.replace('/')
            return
        }

        if (data?.user.name?.toLowerCase() !== routeUsername.toLowerCase()) {
            router.replace('/')
        }
    }, [status, data, username, router])

    const routeUsername = decodeURIComponent(String(username))

    const isAuthorized =
        status === 'authenticated' &&
        data?.user.name?.toLowerCase() === routeUsername.toLowerCase()

    const handleSuspendAccount = async () => {
        try {
            const confirmed = window.confirm('Seguro desea suspender su cuenta?')
            if (!confirmed) {
                setAction(null)
                return
            }
            setMessage('')
            setSending(true)
            const res = await usersApi.deactivateMyAccount2()
            if (res.ok) {
                signOut({
                    callbackUrl: "/auth/login"
                })
                return
            }
            if (res.status === 400) {
                setMessage(res.error)
                return
            }
            if (res.status === 429) {
                setMessage(`Error: ${res.error}`)
                return
            }
            setServerError({ status: res.status, message: res.error })
            return
        } catch (error) {
            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        } finally {
            setSending(false)
        }
    }

    if (status === 'loading' || !isAuthorized) {
        return null
    }

    if (serverError) return <ServerErrorPage message={serverError.message} />

    return (
        <main className={styles.editProfile}>
            <h1 className={styles.title}>
                Edita tus datos cuando quieras!
            </h1>

            {message && (
                <p className={styles.message}>{message}</p>
            )}

            <section className={styles.options}>

                <div className={styles.option}>
                    <span>Cambiar nombre de usuario</span>
                    {action === 'username' ? (
                        <ChangeUsername
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                            updateSession={update}
                        />
                    ) : (
                        <button onClick={() => setAction('username')}>
                            Cambiar
                        </button>
                    )}
                </div>
                {data.user.authMethod === 'credentials' &&
                    <div className={styles.option}>
                        <span>Cambiar password</span>
                        {action === 'password' ? (
                            <ChangePassword
                                setServerError={setServerError}
                                setSending={setSending}
                                sending={sending}
                                setMessage={setMessage}
                                setAction={setAction}
                            />
                        ) : (
                            <button onClick={() => setAction('password')}>
                                Cambiar
                            </button>
                        )}
                    </div>
                }

                {data.user.authMethod === 'credentials' &&
                    <div className={styles.option}>
                        <span>Cambiar email</span>
                        {action === 'email' ? (
                            <ChangeEmail
                                setServerError={setServerError}
                                setSending={setSending}
                                sending={sending}
                                setMessage={setMessage}
                                setAction={setAction}
                            />
                        ) : (
                            <button onClick={() => setAction('email')}>
                                Cambiar
                            </button>
                        )}
                    </div>
                }


                <div className={styles.option}>
                    <span>Cambiar foto de perfil</span>
                    {action === 'pic' ? (
                        <UploadPicProfile
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                            updateSession={update}
                        />
                    ) : (
                        <button onClick={() => setAction('pic')}>
                            Cambiar
                        </button>
                    )}
                </div>

                <div className={styles.option}>
                    <span>
                        Cambiar cuenta a {data?.user.visibility ? 'Privada' : 'Pública'}
                    </span>
                    {action === 'privacy' ? (
                        <ChangeAccountPrivacy
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                            updateSession={update}
                        />
                    ) : (
                        <button onClick={() => setAction('privacy')}>
                            Cambiar
                        </button>
                    )}
                </div>

                <div className={styles.option}>
                    <span>Subir CV</span>
                    {action === 'cv' ? (
                        <UploadCv
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    ) : (
                        <button onClick={() => setAction('cv')}>
                            Cambiar
                        </button>
                    )}
                </div>

                <div className={styles.option}>
                    <span>Agregar/Cambiar descripcion</span>
                    {action === 'description' ? (
                        <ChangeDescriptionForm
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    ) : (
                        <button onClick={() => setAction('description')}>
                            Cambiar
                        </button>
                    )}
                </div>

                {data.user.authMethod === 'credentials' &&
                    <div className={styles.option}>
                        <span>Eliminar cuenta</span>
                        {action === 'delete' ? (
                            <SuspendAccount
                                setServerError={setServerError}
                                setSending={setSending}
                                sending={sending}
                                setMessage={setMessage}
                                setAction={setAction}
                            />
                        ) : (
                            <button onClick={() => setAction('delete')}>
                                Eliminar
                            </button>
                        )}
                    </div>
                }
                {data.user.authMethod === 'google' &&
                    <div className={styles.option}>
                        <span>Eliminar cuenta</span>
                        {action === 'delete' ? (
                            <button onClick={()=>handleSuspendAccount()}>Confirmar</button>
                        ) : (
                            <button onClick={() => setAction('delete')}>
                                Eliminar
                            </button>
                        )}
                    </div>
                }


            </section>
        </main>
    )
}

export default EditProfilePage