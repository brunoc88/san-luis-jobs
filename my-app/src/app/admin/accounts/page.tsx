'use client'

import AccountsPanel from "@/components/auth/admin/AccountsPanel"
import AdminOnly from "@/components/auth/AdminOnly"
import ServerErrorPage from "@/components/common/ServerErrorPage"
import { usersApi } from "@/lib/api/users/users"
import { Account } from "@/types/user/user.info.type"
import { useEffect, useState } from "react"

const AccountsListPage = () => {
    const [loading, setLoading] = useState<boolean>(true)
    const [accounts, setAccounts] = useState<Account[]>()
    const [empty, setEmpty] = useState<boolean>(false)
    const [hasNextPage, setHasNextPage] = useState<boolean>(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()

    useEffect(() => {
        const loadAccounts = async () => {
            try {
                const res = await usersApi.getAccounts()
                if (res.ok) {
                    setAccounts(res.data.accounts)
                    setEmpty(res.data.accounts.length === 0)
                    setHasNextPage(res.data.hasNextPage)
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
        loadAccounts()

    }, [])

    if (serverError) return <ServerErrorPage message={serverError.message} />
    return (
        <AdminOnly>
            <div>
                {loading ? (
                    <p>Cargando...</p>
                ) : (
                    <div>
                        <h1>Listado de cuentas</h1>
                        {empty ? (
                            <p>No hay cuentas registradas</p>
                        ) : (
                            <AccountsPanel
                                accounts={accounts}
                                hasNextPage={hasNextPage}
                            />
                        )}
                    </div>
                )}
            </div>
        </AdminOnly>
    )
}

export default AccountsListPage