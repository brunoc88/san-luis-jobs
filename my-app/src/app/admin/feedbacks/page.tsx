'use client'

import FeedBackPanel from "@/components/auth/admin/feedbacks/FeedbackPanel"
import AdminOnly from "@/components/auth/AdminOnly"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import { feedbackApi } from "@/lib/api/feebacks/feebacks"
import { Feedback } from "@/types/feedback/feedback.type"
import { useEffect, useState } from "react"
import styles from './FeedbackListPage.module.css'

const FeedbackListPage = () => {
    const [feedbacks, setFeedbacks] = useState<Feedback[]>()
    const [loading, setLoading] = useState<boolean>(true)
    const [hasNextPage, setHasNextPage] = useState<boolean>(false)
    const [empty, setEmpty] = useState<boolean>(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()

    useEffect(()=>{
        const loadFeebacks = async () => {
            try {
                const res = await feedbackApi.getAllFeedbacks()
                if(res.ok) {
                    setFeedbacks(res.data.feedbacks)
                    setEmpty(res.data.feedbacks.length === 0)
                    setHasNextPage(res.data.hasNextPage)
                    return
                }
                setServerError({status:res.status, message:res.error})
                return
            } catch (error) {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            } finally {
                setLoading(false)
                return
            }
        }

        loadFeebacks()
    },[])

    if(loading) return <p>Cargando...</p>
    if(serverError) return <ServerErrorPage message={serverError.message}/>

    return(
        <AdminOnly>
            <div>
                <h1 className={styles.title}>Lista de Opiniones</h1>
                <div>
                    {empty?(
                        <p className={styles.empty}>No hay opiniones</p>
                    ):
                    (<FeedBackPanel
                        feedbacks = {feedbacks}
                        setFeedbacks={setFeedbacks}
                        hasNextPage={hasNextPage}
                        setHasNextPage={setHasNextPage}
                        serverError={serverError}
                        setServerError={setServerError}
                    />)}
                </div>
            </div>
            
        </AdminOnly>
    )

}

export default FeedbackListPage