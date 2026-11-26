import NotFoundPage from "@/components/common/NotFoundPage"
import RelativeDate from "@/components/common/RelativeDate"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import { feedbackApi } from "@/lib/api/feebacks/feebacks"
import { useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import styles from './Description.module.css'

type FeedbackDescriptionProps = {
    id: number
}

const FeedbackDescription = ({ id }: FeedbackDescriptionProps) => {
    const [loading, setLoading] = useState<boolean>(true)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [data, setData] = useState<{id:number, createdAt:Date, from:string, opinion:string}>()
    const router = useRouter()

    useEffect(() => {
        const loadFeedbackInfo = async () => {
            try {
                const res = await feedbackApi.getFeedbackById(id)
                if (res.ok) {
                    setData(res.data.feedback)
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
                setLoading(false)
            }
        }

        loadFeedbackInfo()

    }, [])

    const deteleComplaint = async () => {
        try {
            const confirmed = window.confirm(
                '¿Seguro que desea eliminar esta opinion?'
            )

            if (!confirmed) return

            const res = await feedbackApi.delete(id)
            if (res.ok) {
                router.push('/admin/feedbacks')
                return
            }
            setServerError({ status: res.status, message: res.error })
            return
        } catch (error) {
            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        }
    }
    if (serverError && serverError?.status === 404) return <NotFoundPage message={serverError.message} />
    if (serverError && serverError.status !== 404) return <ServerErrorPage message={serverError.message} />
    if (loading) <p>Cargando...</p>

    if (!data) return <p>No se pudo cargar la opinion.</p>

    return (
        <div className={styles.page}>
            <h1 className={styles.title}>Opinion N° {id}</h1>

            <div className={styles.date}>
                Hace <RelativeDate date={data.createdAt} />
            </div>

            <section className={styles.card}>
                <div className={styles.field}>
                    <span>De:</span>
                    <p>{data?.from}</p>
                </div>

                

                <div className={styles.explanation}>
                    <span>Opinion:</span>
                    <p>{data.opinion}</p>
                </div>
            </section>

            <div className={styles.actions}>
                <button onClick={deteleComplaint}>Eliminar</button>
                <button onClick={() => router.push('/admin/feedbacks')}>
                    Volver
                </button>
            </div>
        </div>
    )
}

export default FeedbackDescription