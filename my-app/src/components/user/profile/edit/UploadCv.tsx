import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { Dispatch, SetStateAction } from "react"
import { useForm } from "react-hook-form"

type UploadCvProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
}

const UploadCv = ({ setServerError, setSending, sending, setMessage, setAction }: UploadCvProps) => {
    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm()

    const handleUploadCv = async (data: any) => {
        try {
            setMessage('')
            setSending(true)
            const formData = new FormData()
            formData.append('cvFile', data.file[0])

            const res = await usersApi.uploadCv(formData)
            if (res.ok) {
                setAction(null)
                setMessage('Carga de cv exitosa!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error al subir cv: ${res.error}`)
                return
            }

            else if (res.status === 400) {
                setMessage(`Error al subir cv: ${res.error}`)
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
            <form onSubmit={handleSubmit(handleUploadCv)}>
                {!sending ? (
                    <div>
                        <input
                            type="file"
                            {...register('file')}
                        />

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

export default UploadCv