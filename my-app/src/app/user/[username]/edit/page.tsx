'use client'

import ServerErrorPage from "@/components/common/ServerErrorPage"
import ChangeAccountPrivacy from "@/components/user/profile/edit/ChangeAccountPrivacy"
import ChangeEmail from "@/components/user/profile/edit/ChangeEmail"
import ChangePassword from "@/components/user/profile/edit/ChangePassword"
import ChangeUsername from "@/components/user/profile/edit/ChangeUsername"
import SuspendAccount from "@/components/user/profile/edit/SuspendAccount"
import UploadCv from "@/components/user/profile/edit/UploadCv"
import UploadPicProfile from "@/components/user/profile/edit/uploadPicProfile"
import { useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"

export type EditAction =
    | 'username'
    | 'password'
    | 'email'
    | 'picture'
    | 'privacy'
    | 'delete'
    | 'cv'
    | 'pic'
    | null

const EditProfilePage = () => {
    const { data, status } = useSession()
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

        {/**
            if (data?.user.name !== username) {
            router.replace('/')
            return
        }
        */}

    }, [status])


    
    if (serverError) return <ServerErrorPage message={serverError.message} />
    return (
        <div>
            <div>
                <h1>Edita tus datos cuando quieras!</h1>
                <div>{message}</div>
                <div>
                    Cambiar nombre de usuario
                    {action === 'username' &&
                        <ChangeUsername
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'username') &&
                        <div>
                            <button
                                onClick={() => setAction('username')}
                            >Cambiar</button>
                        </div>
                    }

                </div>
                <div>
                    Cambiar Password
                    {action === 'password' &&
                        <ChangePassword
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'password') &&
                        <div>
                            <button
                                onClick={() => setAction('password')}
                            >Cambiar</button>
                        </div>
                    }

                </div>
                <div>
                    Cambiar cuenta a {data?.user.visibility ? 'Privada' : 'Publica'}
                    {action === 'privacy' &&
                        <ChangeAccountPrivacy
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'privacy') &&
                        <div>
                            <button
                                onClick={() => setAction('privacy')}
                            >Cambiar</button>
                        </div>
                    }

                </div>
                <div>
                    Cambiar Email
                    {action === 'email' &&
                        <ChangeEmail
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'email') &&
                        <div>
                            <button
                                onClick={() => setAction('email')}
                            >Cambiar</button>
                        </div>
                    }
                </div>
                <div>
                    Subir Cv
                    {action === 'cv' &&
                        <UploadCv
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'cv') &&
                        <div>
                            <button
                                onClick={() => setAction('cv')}
                            >Cambiar</button>
                        </div>
                    }

                </div> 
                <div>
                    Cambiar foto de perfil
                    {action === 'pic' &&
                        <UploadPicProfile
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'pic') &&
                        <div>
                            <button
                                onClick={() => setAction('pic')}
                            >Cambiar</button>
                        </div>
                    }

                </div> 
                <div>
                    Suspender cuenta
                    {action === 'delete' &&
                        <SuspendAccount
                            setServerError={setServerError}
                            setSending={setSending}
                            sending={sending}
                            setMessage={setMessage}
                            setAction={setAction}
                        />
                    }
                    {(action !== 'delete') &&
                        <div>
                            <button
                                onClick={() => setAction('delete')}
                            >Cambiar</button>
                        </div>
                    }

                </div>       
            </div>
        </div>
    )
}

export default EditProfilePage