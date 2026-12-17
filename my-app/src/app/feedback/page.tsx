
'use client'

import { zodResolver } from "@hookform/resolvers/zod"
import { useEffect, useState } from "react"
import { useForm } from "react-hook-form"
import { FeedBackRegisterSchema } from "@/lib/schemas/feedback/feedback.register.schema"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { feedbackApi } from "@/lib/api/feebacks/feebacks"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import styles from "./FeedbackFormPage.module.css"

const FeedbackFormPage = () => {
    const [sending, setSending] = useState<boolean>(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [message, setMessage] = useState<string>()
    const [limitError, setLimitError] = useState<string>()
    const { status } = useSession()
    const router = useRouter()

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<{ opinion: string }>({
        resolver: zodResolver(FeedBackRegisterSchema),
        defaultValues: {}
    })

    useEffect(() => {
        if (status === "unauthenticated") {
            router.replace('/')
        }
    }, [status, router])

    // El mensaje desaparece automáticamente.
    useEffect(() => {
        if (!message) return

        const timeout = setTimeout(() => {
            setMessage(undefined)
        }, 3500)

        return () => clearTimeout(timeout)
    }, [message])

    const handleSendFeedback = async (data: { opinion: string }) => {
        try {
            setSending(true)
            setMessage(undefined)

            const res = await feedbackApi.sendFeedback(data)

            if (res.ok) {
                reset()
                setMessage('¡Opinión enviada! Gracias por colaborar.')
                return
            }

            if (res.status === 429) {
                setLimitError(res.error)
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

    if (status === "loading" || status === "unauthenticated") {
        return null
    }

    if (serverError) {
        return <ServerErrorPage message={serverError.message} />
    }

    return (
        <main className={styles.feedbackPage}>
            <section className={styles.feedbackCard}>
                <h1 className={styles.title}>Compartí tu opinión</h1>

                <p className={styles.description}>
                    Dejanos tu opinión para seguir mejorando nuestro sitio
                    y ofrecerte una mejor experiencia.
                </p>

                {message && (
                    <div className={styles.message} role="status" aria-live="polite">
                        {message}
                    </div>
                )}

                {limitError && (
                    <div className={styles.limitError} role="alert">
                        {limitError}
                    </div>
                )}
                <form
                    className={styles.form}
                    onSubmit={handleSubmit(handleSendFeedback)}
                >
                    <label htmlFor="opinion">
                        Tu opinión
                    </label>

                    <textarea
                        id="opinion"
                        {...register('opinion')}
                        placeholder="Escribí aquí tu opinión..."
                        disabled={sending}
                        aria-invalid={!!errors.opinion}
                    />

                    {errors.opinion && (
                        <span className={styles.error}>
                            {errors.opinion.message}
                        </span>
                    )}

                    <button type="submit" disabled={sending}>
                        {sending ? 'Enviando opinión...' : 'Enviar opinión'}
                    </button>
                </form>
            </section>
        </main>
    )
}

export default FeedbackFormPage
