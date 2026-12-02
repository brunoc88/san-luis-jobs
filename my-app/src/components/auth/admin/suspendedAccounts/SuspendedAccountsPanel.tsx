'use client'

import { usersApi } from "@/lib/api/users/users"
import { SuspendeAccount } from "@/types/user/user.info.type"
import {
    Dispatch,
    SetStateAction,
    useEffect,
    useRef,
    useState
} from "react"
import { usePathname, useRouter, useSearchParams } from "next/navigation"
import "./SuspendedAccountsPanel.css"

type SuspendedAccountsPanelProps = {
    accounts: SuspendeAccount[] | undefined
    setAccounts: Dispatch<SetStateAction<SuspendeAccount[] | undefined>>
    hasNextPage: boolean
    setHasNextPage: Dispatch<SetStateAction<boolean>>
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
}

const SuspendedAccountsPanel = ({
    accounts,
    setAccounts,
    hasNextPage,
    setHasNextPage,
    setServerError
}: SuspendedAccountsPanelProps) => {
    const router = useRouter()
    const pathname = usePathname()
    const searchParams = useSearchParams()

    const initialPage = Number(searchParams.get('page')) || 1

    const [page, setPage] = useState<number>(initialPage)
    const [search, setSearch] = useState<string>('')
    const [loading, setLoading] = useState<boolean>(false)

    const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)
    const requestRef = useRef(0)

    const updateUrl = (nextPage: number) => {
        const params = new URLSearchParams(searchParams.toString())
        params.set('page', String(nextPage))
        router.replace(`${pathname}?${params.toString()}`, { scroll: false })
    }

    const loadAccounts = async (nextPage: number, searchValue = '') => {
        const requestId = ++requestRef.current

        try {
            setLoading(true)

            const res = await usersApi.getSuspendedAccounts(nextPage, searchValue)

            // Evita que una respuesta anterior sobrescriba una búsqueda más reciente.
            if (requestId !== requestRef.current) return

            if (res.ok) {
                setAccounts(res.data.accounts)
                setHasNextPage(res.data.hasNextPage)
                setPage(nextPage)
                updateUrl(nextPage)
                return
            }

            setServerError({ status: res.status, message: res.error })
        } catch {
            if (requestId !== requestRef.current) return

            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        } finally {
            if (requestId === requestRef.current) {
                setLoading(false)
            }
        }
    }

    useEffect(() => {
        if (debounceRef.current) {
            clearTimeout(debounceRef.current)
        }

        debounceRef.current = setTimeout(() => {
            loadAccounts(1, search)
        }, 400)

        return () => {
            if (debounceRef.current) {
                clearTimeout(debounceRef.current)
            }
        }
    }, [search])

    const handlePageChange = (nextPage: number) => {
        loadAccounts(nextPage, search)
    }

    const handleActivateSuspendAccount = async (id: number) => {
        try {
            const confirmed = window.confirm('Seguro que desea levantar la suspensión de esta cuenta?')
            if (!confirmed) return
            const res = await usersApi.activateSuspendedAccount(id)
            if (res.ok) {
                await reloadAccounts(requestRef.current)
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

    const reloadAccounts = async (currentPage: number) => {
        const res = await usersApi.getSuspendedAccounts(currentPage)

        if (!res.ok) {
            setServerError({ status: res.status, message: res.error })
            return
        }

        if (res.data.accounts.length === 0 && currentPage > 1) {
            await reloadAccounts(currentPage - 1)
            return
        }

        setAccounts(res.data.accounts)
        setHasNextPage(res.data.hasNextPage)
        setPage(currentPage)
    }
    return (
        <section className="suspended-panel">
            <header className="suspended-header">
                <div>
                    <h1 className="title">Cuentas suspendidas</h1>
                </div>
            </header>

            <div className="suspended-search">
                <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Buscar por nombre de usuario o email..."
                    aria-label="Buscar cuentas suspendidas"
                />
            </div>

            <div className="suspended-list">
                {loading ? (
                    <p className="suspended-feedback">Cargando cuentas...</p>
                ) : accounts && accounts.length > 0 ? (
                    accounts.map((account) => (
                        <article className="suspended-account" key={account.id}>
                            <div className="suspended-user">
                                <img
                                    src={account.pic || '/default-avatar.png'}
                                    alt={`Foto de ${account.username}`}
                                />

                                <div className="suspended-user-info">
                                    <h2>{account.username}</h2>
                                    <p>{account.email}</p>
                                </div>
                            </div>

                            <div className="suspended-actions">
                                <button
                                    type="button"
                                    className="suspended-activate"
                                    onClick={() => handleActivateSuspendAccount(account.id)}
                                >
                                    Levantar suspensión 
                                </button>

                                <button
                                    type="button"
                                    className="suspended-view"
                                    onClick={()=> router.push(`/admin/suspended-accounts/${account.id}`)}
                                >
                                    Ver
                                </button>
                            </div>
                        </article>
                    ))
                ) : (
                    <p className="suspended-feedback">
                        No se encontraron cuentas suspendidas.
                    </p>
                )}
            </div>

            <footer className="suspended-pagination">
                <button
                    type="button"
                    onClick={() => handlePageChange(page - 1)}
                    disabled={page <= 1 || loading}
                >
                    Anterior
                </button>

                <span>Página {page}</span>

                <button
                    type="button"
                    onClick={() => handlePageChange(page + 1)}
                    disabled={!hasNextPage || loading}
                >
                    Siguiente
                </button>
            </footer>
        </section>
    )
}

export default SuspendedAccountsPanel
