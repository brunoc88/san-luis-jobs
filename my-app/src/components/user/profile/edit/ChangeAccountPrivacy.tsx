import { EditAction } from "@/app/user/[username]/edit/page"
import { usersApi } from "@/lib/api/users/users"
import { Dispatch, SetStateAction } from "react"


type ChangeAccountPrivacyProps = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    setSending: Dispatch<SetStateAction<boolean | undefined>>
    sending: boolean | undefined
    setMessage: Dispatch<SetStateAction<string | undefined>>
    setAction: Dispatch<SetStateAction<EditAction>>
    updateSession: () => Promise<unknown>
}

const ChangeAccountPrivacy = ({ setServerError, setSending, sending, setMessage, setAction, updateSession }: ChangeAccountPrivacyProps) => {

    const handleChangePrivacty = async () => {
        try {
            setMessage('')
            setSending(true)
            const res = await usersApi.changePrivacy()
            if (res.ok) {
                await updateSession()
                setAction(null)
                setMessage('Cambio de privacidad exitoso!')
                return
            }
            else if (res.status === 429) {
                setMessage(`Error cambio privacidad: ${res.error}`)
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
            (<button
                onClick={()=>handleChangePrivacty()}
            >Enviar</button>) : (
                <p>Enviando...</p>
            )}
        </div>
    )
}

export default ChangeAccountPrivacy