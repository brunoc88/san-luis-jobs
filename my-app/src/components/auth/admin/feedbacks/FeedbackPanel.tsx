import { Feedback } from '@/types/feedback/feedback.type'
import styles from './AdminPanel.module.css'
import { Dispatch, SetStateAction, useState } from 'react'
import { feedbackApi } from '@/lib/api/feebacks/feebacks'
import ServerErrorPage from '@/components/common/ServerErrorPage'
import { useSession } from 'next-auth/react'
import { useRouter } from "next/navigation"

type FeebackPanelProps = {
    feedbacks: Feedback[] | undefined
    setFeedbacks: Dispatch<SetStateAction<Feedback[] | undefined>>
    hasNextPage: boolean
    setHasNextPage: Dispatch<SetStateAction<boolean>>
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    serverError: { status: number, message: string } | undefined
}
type Action = 'more' | 'less'


const FeedBackPanel = ({ feedbacks, setFeedbacks, hasNextPage, setHasNextPage, serverError, setServerError }: FeebackPanelProps) => {
    const [page, setPage] = useState<number>(1)
    const [loadingPage, setLoadingPage] = useState<boolean>(false)
    const [deleteError, setDeleteError] = useState<string | null>(null)
    const { data } = useSession()
    const router = useRouter()

    const loadMoreOrLessFeebacks = async (action: Action) => {
        const nextPage = action === 'more' ? page + 1 : page - 1

        setLoadingPage(true)

        try {
            const res = await feedbackApi.getAllFeedbacks(nextPage)

            if (res.ok) {
                setFeedbacks(res.data.feedbacks)
                setHasNextPage(res.data.hasNextPage)
                setPage(nextPage)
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
            setLoadingPage(false)
        }
    }


    const deleteFeedback = async (id: number) => {
        setDeleteError(null)

        try {
            const confirmed = window.confirm(
                '¿Seguro que desea eliminar esta opinion?'
            )

            if (!confirmed) return

            const res = await feedbackApi.delete(id)

            if (res.ok) {
                await reloadFeedbacks(page)
                return
            }

            if (res.status === 403 && data?.user.role === 'admin') {
                setServerError({ status: res.status, message: res.error })
                return
            }

            setDeleteError(res.error)
            return
        } catch (error) {
            setServerError({
                status: 0,
                message: 'No se pudo conectar con el servidor. Intentá nuevamente.'
            })
        }
    }

    const reloadFeedbacks = async (currentPage: number) => {
        const res = await feedbackApi.getAllFeedbacks(currentPage)

        if (!res.ok) {
            setServerError({status:res.status, message:res.error})
            return
        }

        if (res.data.feedbacks.length === 0 && currentPage > 1) {
            await reloadFeedbacks(currentPage - 1)
            return
        }

        setFeedbacks(res.data.feedbacks)
        setHasNextPage(res.data.hasNextPage)
        setPage(currentPage)
    }

    if (serverError) return <ServerErrorPage message={serverError.message} />

    if (feedbacks) return (
        <div>
            <div className={styles.container}>
                <table className={styles.table}>
                    <thead>
                        <tr>
                            <th>Fecha</th>
                            <th>Opinion</th>
                            <th>Usuario</th>
                            <th>Acción</th>
                        </tr>
                    </thead>

                    <tbody>
                        {feedbacks?.map(f => (
                            <tr key={f.id}>
                                <td>
                                    {new Date(f.date).toLocaleDateString('es-AR')}
                                </td>
                                <td>{f.opinion}</td>
                                <td>{f.user}</td>
                                <td>
                                    <div className={styles.actions}>
                                        <button
                                            onClick={() => {deleteFeedback(f.id) }}
                                            className={styles.deleteButton}>Eliminar</button>
                                        <button
                                            onClick={() => {router.push(`/admin/feedbacks/${f.id}`)}}
                                            className={styles.viewButton}>Ver</button>
                                    </div>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>

                <div className={styles.pagination}>
                    {page > 1 && (
                        <button
                            onClick={() => loadMoreOrLessFeebacks('less')}
                            disabled={loadingPage}
                        >
                            Anterior
                        </button>
                    )}

                    {hasNextPage && (
                        <button
                            onClick={() => loadMoreOrLessFeebacks('more')}
                            disabled={loadingPage}
                        >
                            Siguiente
                        </button>
                    )}

                    {loadingPage && <span>Cargando...</span>}
                </div>
            </div>

            {deleteError && (
                <p className={styles.error}>
                    {deleteError}
                </p>
            )}

        </div >
    )
}

export default FeedBackPanel