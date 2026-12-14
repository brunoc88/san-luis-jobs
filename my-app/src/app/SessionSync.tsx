
'use client'

import { useEffect, useRef } from "react"
import { signOut, useSession } from "next-auth/react"
import { usePathname } from "next/navigation"
import { usersApi } from "@/lib/api/users/users"

export const SessionSync = () => {
    const { data: session, status, update } = useSession()
    const pathname = usePathname()
    const checking = useRef(false)

    useEffect(() => {
        if (status !== "authenticated" || !session?.user?.id) return

        const checkCurrentSession = async () => {
            if (checking.current) return

            checking.current = true

            try {
                const res = await usersApi.checkSession()
                const userInfo = res.data.userInfo

                if (!userInfo.isActive || userInfo.isSuspended) {
                    await signOut({ callbackUrl: "/auth/login" })
                    return
                }

                const hasChanges =
                    session.user.name !== userInfo.username ||
                    session.user.email !== userInfo.email ||
                    session.user.visibility !== userInfo.visibility ||
                    session.user.pic !== userInfo.pic ||
                    session.user.role !== userInfo.role

                if (hasChanges) {
                    await update()
                }

            } catch (error) {
                console.error("Error al comprobar la sesión:", error)
            } finally {
                checking.current = false
            }
        }

        const handleVisibilityChange = () => {
            if (document.visibilityState === "visible") {
                checkCurrentSession()
            }
        }

        checkCurrentSession()

        const interval = setInterval(checkCurrentSession, 60_000)

        document.addEventListener("visibilitychange", handleVisibilityChange)

        return () => {
            clearInterval(interval)
            document.removeEventListener("visibilitychange", handleVisibilityChange)
        }

    }, [status, session?.user?.id, pathname, update])

    return null
}
