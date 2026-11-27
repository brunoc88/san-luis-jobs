
'use client'

import { Account } from "@/types/user/user.info.type"
import { useSession } from "next-auth/react"
import { Dispatch, SetStateAction, useEffect, useRef, useState } from "react"
import { usersApi } from "@/lib/api/users/users"
import styles from "./AccountPanel.module.css"

type AccountPanelProps = {
    accounts: Account[] | undefined
    setAccounts: Dispatch<SetStateAction<Account[] | undefined>>
    hasNextPage: boolean
    setHasNextPage: Dispatch<SetStateAction<boolean>>
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
}

type Action = 'more' | 'less'
type ToggleAction = 'revoke' | 'give'

type Toast = {
    message: string
    type: 'success' | 'error'
}

const UserRoles: Record<Account['role'], string> = {
    common: 'Común',
    admin: 'Administrador',
    superAdmin: 'Super Administrador'
}

const AccountsPanel = ({
    accounts,
    setAccounts,
    hasNextPage,
    setHasNextPage,
    setServerError
}: AccountPanelProps) => {

    const { data } = useSession()

    const [page, setPage] = useState(1)
    const [loadingPage, setLoadingPage] = useState(false)
    const [search, setSearch] = useState("")
    const [searchLoading, setSearchLoading] = useState(false)
    const [noResults, setNoResults] = useState(false)
    const [toast, setToast] = useState<Toast | null>(null)
    const [processingId, setProcessingId] = useState<number | null>(null)

    const initialRender = useRef(true)
    const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null)

    const showToast = (message: string, type: Toast['type']) => {
        if (toastTimer.current) {
            clearTimeout(toastTimer.current)
        }

        setToast({ message, type })

        toastTimer.current = setTimeout(() => {
            setToast(null)
            toastTimer.current = null
        }, 3000)
    }

    useEffect(() => {
        return () => {
            if (toastTimer.current) {
                clearTimeout(toastTimer.current)
            }
        }
    }, [])

    const reloadAccounts = async (currentPage: number, searchTerm = search) => {
        const res = await usersApi.getAccounts(currentPage, searchTerm.trim())

        if (!res.ok) {
            setServerError({ status: res.status, message: res.error })
            return
        }

        if (res.data.accounts.length === 0 && currentPage > 1) {
            await reloadAccounts(currentPage - 1, searchTerm)
            return
        }

        setAccounts(res.data.accounts)
        setHasNextPage(res.data.hasNextPage)
        setPage(currentPage)
        setNoResults(res.data.accounts.length === 0)
    }

    // Búsqueda automática con debounce
    useEffect(() => {
        if (initialRender.current) {
            initialRender.current = false
            return
        }

        const timer = setTimeout(async () => {
            setSearchLoading(true)

            try {
                await reloadAccounts(1, search)
            } catch {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            } finally {
                setSearchLoading(false)
            }
        }, 400)

        return () => clearTimeout(timer)
    }, [search])

    const loadMoreOrLessAccounts = async (action: Action) => {
        const nextPage = action === 'more' ? page + 1 : page - 1

        setLoadingPage(true)

        try {
            await reloadAccounts(nextPage)
        } catch {
            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        } finally {
            setLoadingPage(false)
        }
    }

    const handleToggleRole = async (id: number, action: ToggleAction) => {
        if (action === 'revoke') {
            const confirmed = window.confirm(
                '¿Seguro que desea quitar el rol de administrador?'
            )

            if (!confirmed) return
        }

        try {
            setProcessingId(id)

            const res = await usersApi.toggleRole(id)

            if (!res.ok) {
                showToast(res.error, 'error')
                return
            }

            showToast(
                action === 'give'
                    ? 'Rol de administrador asignado correctamente.'
                    : 'Rol de administrador revocado correctamente.',
                'success'
            )

            await reloadAccounts(page)
        } catch {
            showToast(
                'No se pudo actualizar el rol. Intentá nuevamente.',
                'error'
            )
        } finally {
            setProcessingId(null)
        }
    }

    const handleActivateAccount = async (userId: number) => {
        try {
            setProcessingId(userId)

            const res = await usersApi.activateAccount(userId)

            if (!res.ok) {
                showToast(res.error, 'error')
                return
            }

            showToast('Cuenta activada correctamente.', 'success')

            await reloadAccounts(page)
        } catch {
            showToast(
                'No se pudo activar la cuenta. Intentá nuevamente.',
                'error'
            )
        } finally {
            setProcessingId(null)
        }
    }

    if (accounts === undefined) {
        return null
    }

    return (
        <div className={styles.panel}>
            {toast && (
                <div
                    className={`${styles.toast} ${styles[toast.type]}`}
                    role="status"
                    aria-live="polite"
                >
                    {toast.message}
                </div>
            )}

            <div className={styles.searchContainer}>
                <input
                    className={styles.searchInput}
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Ingrese nombre de usuario o email"
                />
            </div>

            {searchLoading ? (
                <p className={styles.message}>Buscando cuentas...</p>
            ) : noResults ? (
                <p className={styles.message}>No se encontraron resultados.</p>
            ) : (
                <div className={styles.container}>
                    <table className={styles.table}>
                        <thead>
                            <tr>
                                <th>Id</th>
                                <th>Email</th>
                                <th>Usuario</th>
                                <th>Estado</th>
                                <th>Rol</th>
                                <th>Acción</th>
                            </tr>
                        </thead>

                        <tbody>
                            {accounts.map(a => (
                                <tr key={a.id}>
                                    <td>{a.id}</td>
                                    <td>{a.email}</td>
                                    <td>{a.username}</td>

                                    <td>
                                        <span className={a.isActive ? styles.active : styles.inactive}>
                                            {a.isActive ? 'Activa' : 'Inactiva'}
                                        </span>
                                    </td>

                                    <td>{UserRoles[a.role]}</td>

                                    <td>
                                        <div className={styles.actions}>
                                            {data?.user.role === 'superAdmin' &&
                                                a.role !== 'superAdmin' && (
                                                    a.role === 'admin' ? (
                                                        <button
                                                            className={styles.deleteButton}
                                                            onClick={() => handleToggleRole(a.id, 'revoke')}
                                                            disabled={processingId === a.id}
                                                        >
                                                            {processingId === a.id
                                                                ? 'Actualizando...'
                                                                : 'Quitar rol'}
                                                        </button>
                                                    ) : (
                                                        <button
                                                            className={styles.viewButton}
                                                            onClick={() => handleToggleRole(a.id, 'give')}
                                                            disabled={processingId === a.id}
                                                        >
                                                            {processingId === a.id
                                                                ? 'Actualizando...'
                                                                : 'Dar rol'}
                                                        </button>
                                                    )
                                                )}

                                            {!a.isActive && a.role !== 'superAdmin' && (
                                                <button
                                                    className={styles.activateButton}
                                                    onClick={() => handleActivateAccount(a.id)}
                                                    disabled={processingId === a.id}
                                                >
                                                    {processingId === a.id
                                                        ? 'Actualizando...'
                                                        : 'Activar cuenta'}
                                                </button>
                                            )}
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className={styles.pagination}>
                        {page > 1 && (
                            <button
                                onClick={() => loadMoreOrLessAccounts('less')}
                                disabled={loadingPage}
                            >
                                Anterior
                            </button>
                        )}

                        {hasNextPage && (
                            <button
                                onClick={() => loadMoreOrLessAccounts('more')}
                                disabled={loadingPage}
                            >
                                Siguiente
                            </button>
                        )}

                        {loadingPage && <span>Cargando...</span>}
                    </div>
                </div>
            )}
        </div>
    )
}

export default AccountsPanel
