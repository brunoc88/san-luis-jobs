import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { changePasswordSchema } from "@/lib/schemas/user/change-password.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dispatch, SetStateAction } from "react"
import { useForm } from "react-hook-form"

type ChangePasswordProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
}

const ChangePassword = ({ setServerError, setSending, sending, setMessage, setAction }: ChangePasswordProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ currentPassword: string, password: string, password2: string }>({
        resolver: zodResolver(changePasswordSchema),
        defaultValues: {}
    })

    const handleChangePassword = async (data: { currentPassword: string, password: string, password2: string }) => {
        try {
            setMessage('')
            setSending(true)
            const res = await usersApi.changePassword(data)
            if (res.ok) {
                setAction(null)
                setMessage('Cambio de password exitoso!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error: Password ${res.error}`)
                return
            }

            else if (res.status === 400) {
                setMessage(`Error: ${res.error}`)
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
            <form onSubmit={handleSubmit(handleChangePassword)}>
                {!sending ? (
                    <div>
                        <input
                            type="text"
                            placeholder="Ingrese su password actual"
                            {...register('currentPassword')}
                        />
                        <div>
                            {errors.currentPassword &&
                                <span>{errors.currentPassword.message}</span>
                            }
                        </div>

                        <input
                            type="text"
                            placeholder="Nuevo password"
                            {...register('password')}
                        />
                        <div>
                            {errors.password &&
                                <span>{errors.password.message}</span>
                            }
                        </div>

                        <input
                            type="text"
                            placeholder="Confirmar nuevo password"
                            {...register('password2')}
                        />
                        <div>
                            {errors.password2 &&
                                <span>{errors.password2.message}</span>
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

export default ChangePassword