import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { changeEmailSchema } from "@/lib/schemas/user/change-email.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dispatch, SetStateAction } from "react"
import { useForm } from "react-hook-form"

type ChangeEmailProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
}

const ChangeEmail = ({ setServerError, setSending, sending, setMessage, setAction }: ChangeEmailProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ email:  string }>({
        resolver: zodResolver(changeEmailSchema),
        defaultValues: {}
    })

    const handleChangeEmail = async (data: { email: string }) => {
        try {
            setMessage('')
            setSending(true)
            const res = await usersApi.changeEmail(data)
            if (res.ok) {
                setAction(null)
                setMessage('Cambio de email exitoso, revisa tu casilla del email ingresado para confirmar el cambio!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error Cambio de email: ${res.error}`)
                return
            }
            else if (res.status === 409) {
                setMessage(res.error)
                reset()
                return
            }
            else if (res.status === 400) {
                setMessage(res.error)
                reset()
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
            <form onSubmit={handleSubmit(handleChangeEmail)}>
                {!sending ? (
                    <div>
                        <input
                            type="text"
                            placeholder="Ingrese nuevo email"
                            {...register('email')}
                        />
                        <div>
                            {errors.email &&
                                <span>{errors.email.message}</span>
                            }
                        </div>

                        <div>
                            <button type="submit">Enviar</button>                    
                        </div>

                    </div>
                ) : (
                    <p>Enviando...</p>
                )}

            </form>
        </div>
    )
}

export default ChangeEmail