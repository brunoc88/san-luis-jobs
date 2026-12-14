import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { changeUsernameSchema } from "@/lib/schemas/user/change-username.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dispatch, SetStateAction } from "react"
import { useForm } from "react-hook-form"

type ChangeUsernameProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
    updateSession: () => Promise<unknown>
}

const ChangeUsername = ({ setServerError, setSending, sending, setMessage, setAction, updateSession }: ChangeUsernameProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ username: string }>({
        resolver: zodResolver(changeUsernameSchema),
        defaultValues: {}
    })

    const handleChangeUsername = async (data: { username: string }) => {
        try {
            setMessage('')
            setSending(true)
            const res = await usersApi.changeUsername(data)
            if (res.ok) {
                await updateSession()
                setAction(null)
                setMessage('Cambio de nombre de usuario exitoso!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error: Cambio de nombre de usuario ${res.error}`)
                return
            }
            else if (res.status === 409) {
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
            <form onSubmit={handleSubmit(handleChangeUsername)}>
                {!sending ? (
                    <div>
                        <input
                            type="text"
                            placeholder="Ingrese nuevo nombre de usuario"
                            {...register('username')}
                        />
                        <div>
                            {errors.username &&
                                <span>{errors.username.message}</span>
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

export default ChangeUsername