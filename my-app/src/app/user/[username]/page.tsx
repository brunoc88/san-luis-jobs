'use client'

import { useParams } from "next/navigation"

const UserProfilePage = () => {
    const { username } = useParams()
    return(
        <div>{username}</div>
    )
}

export default UserProfilePage