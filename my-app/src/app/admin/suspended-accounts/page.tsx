'use client'

import { useEffect, useState } from "react"
import { useSession } from "next-auth/react"
import { useRouter } from "next/navigation"
import { usersApi } from "@/lib/api/users/users"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import SuspendedAccountsPanel from "@/components/auth/admin/suspendedAccounts/SuspendedAccountsPanel"
import { SuspendeAccount } from "@/types/user/user.info.type"
import './SuspendedAccountsListPage.css'

const SuspendedAccountListPage = () => {
    const { status, data } = useSession()
    const router = useRouter()
    const [loading, setLoading] = useState<boolean>(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [empty, setEmpty] = useState<boolean>(false)
    const [hasNextPage, setHasNextPage] = useState<boolean>(false)

    const [accounts, setAccounts] = useState<SuspendeAccount[]>()

    useEffect(() => {
        if (status === 'loading') return

        if (status === 'unauthenticated') {
            router.replace('/')
            return
        }

        if (data?.user.role !== 'superAdmin') {
            router.replace('/')
            return
        }

        const loadAccounts = async () => {
            try {
                setLoading(true)

                const res = await usersApi.getSuspendedAccounts()

                if (res.ok) {
                    setAccounts(res.data.accounts)
                    setEmpty(res.data.accounts.length === 0)
                    setHasNextPage(res.data.hasNextPage)
                    return
                }

                setServerError({ status: res.status, message: res.error })
                return
            } catch {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            } finally {
                setLoading(false)
            }
        }

        loadAccounts()

    }, [status, data, router])

    if (status === 'loading' || loading) {
        return <p>Cargando...</p>
    }

    if (status === 'unauthenticated' || data?.user.role !== 'superAdmin') {
        return null
    }
    if (serverError) return <ServerErrorPage message={serverError.message} />

    return (
        <div className="suspended-page">
            {empty ? (
                <div className="suspended-empty">
                    <div className="suspended-empty-icon">
                        <span>!</span>
                    </div>

                    <h2>No hay cuentas suspendidas</h2>
                    <p>
                        Actualmente no hay cuentas suspendidas para mostrar.
                    </p>
                </div>
            ) : (
                <SuspendedAccountsPanel
                    accounts={accounts}
                    setAccounts={setAccounts}
                    hasNextPage={hasNextPage}
                    setHasNextPage={setHasNextPage}
                    setServerError={setServerError}
                />
            )}
        </div>
    )
}

export default SuspendedAccountListPage