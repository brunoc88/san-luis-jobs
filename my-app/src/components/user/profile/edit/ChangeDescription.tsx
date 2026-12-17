import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { ChangeDescriptionSchema } from "@/lib/schemas/user/change-bio.schema"
import { zodResolver } from "@hookform/resolvers/zod"
import { Dispatch, SetStateAction } from "react"
import { useForm } from "react-hook-form"

type ChangeDescriptionFormProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
}

const ChangeDescriptionForm = ({ setServerError, setSending, sending, setMessage, setAction }: ChangeDescriptionFormProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ description: string }>({
        resolver: zodResolver(ChangeDescriptionSchema),
        defaultValues: {}
    })

    const handleChangeDescription = async (data: { description: string }) => {
        try {
            setMessage('')
            setSending(true)
            const res = await usersApi.updateDescription(data)
            if (res.ok) {
                setAction(null)
                setMessage('Biografia actualizada!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error Biografia:  ${res.error}`)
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
            <form onSubmit={handleSubmit(handleChangeDescription)}>
                {!sending ? (
                    <div>
                        <textarea
                            {...register('description')}
                        />
                        <div>
                            {errors.description &&
                                <span>{errors.description.message}</span>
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

export default ChangeDescriptionForm
