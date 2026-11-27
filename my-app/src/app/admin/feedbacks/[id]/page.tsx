'use client'

import FeedbackDescription from "@/components/auth/admin/feedbacks/FeedbackDescription"
import AdminOnly from "@/components/auth/AdminOnly"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import { useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect } from "react"

const FeedbackInfoPage = () => {
    const { data, status } = useSession()
    const router = useRouter()

    useEffect(() => {
        if (status === 'unauthenticated') {
            router.push('/')
        }
    }, [])
    const { id } = useParams()
    const feedbackId = Number(id)

    if (!Number.isInteger(feedbackId)) {
        return <ServerErrorPage message={"ID Invalido"} />
    }

    if (status === 'loading') return <p>Cargando...</p>
    return (
        <AdminOnly>
            <FeedbackDescription
            id={feedbackId}
            />
        </AdminOnly>
    )
}

export default FeedbackInfoPage