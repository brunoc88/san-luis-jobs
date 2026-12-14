import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { Dispatch, SetStateAction } from "react"
import { signOut } from "next-auth/react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { deactivateAccountSchema } from "@/lib/schemas/user/deactivate-account.schema"


type SuspendAccountProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
}

const SuspendAccount = ({ setServerError, setSending, sending, setMessage, setAction }: SuspendAccountProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ password:string }>({
        resolver: zodResolver(deactivateAccountSchema),
        defaultValues: {}
    })

    const handleSuspendAccount = async (data:{password:string}) => {
        try {
            const confirmed = window.confirm('Seguro desea suspender su cuenta?')
            if (!confirmed) {
                setAction(null)
                return
            }
            setMessage('')
            setSending(true)
            const res = await usersApi.deactivateMyAccount(data)
            if (res.ok) {
                signOut({
                    callbackUrl: "/auth/login"
                })
                return
            }
            if(res.status === 400 ) {
                setMessage(res.error)
                return
            }
            if(res.status === 429) {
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
    return (
        <div>
            {!sending ?
                (
                    <div>
                        <form onSubmit={handleSubmit(handleSuspendAccount)}>
                            <input type="password"
                                placeholder="Ingrese password"
                                {...register('password')}
                            />
                            <div>
                                {errors.password &&
                                    <span>{errors.password.message}</span>
                                }
                            </div>
                            <button
                                type="submit"
                            >Enviar</button>
                        </form>

                    </div>
                ) : (
                    <p>Enviando...</p>
                )}
        </div>
    )
}

export default SuspendAccount