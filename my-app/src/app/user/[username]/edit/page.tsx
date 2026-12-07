'use client'

import { useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect } from "react"

const EditProfilePage = () => {
    const { data, status } = useSession()
    const router = useRouter()
    const { username } = useParams()

    useEffect(() => {
        if (status === 'loading') return

        if (status === 'unauthenticated') {
            router.replace('/')
            return
        }

        if (data?.user.name !== username) {
            router.replace('/')
            return
        }
    }, [status])



    return (
        <div>
            <div>
                <h1>Edita tus datos cuando quieras!</h1>
                <div>
                    
                </div>
            </div>
        </div>
    )
}

export default EditProfilePage