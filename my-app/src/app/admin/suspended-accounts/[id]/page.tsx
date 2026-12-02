
'use client'

import ServerErrorPage from "@/components/common/ServerErrorPage"
import { usersApi } from "@/lib/api/users/users"
import { useSession } from "next-auth/react"
import { useParams, useRouter } from "next/navigation"
import { useEffect, useState } from "react"
import "./SuspensionAuditPage.css"

const SuspensionAuditPage = () => {
    const { id } = useParams()
    const auditId = Number(id)

    const { status, data } = useSession()
    const router = useRouter()

    const [loading, setLoading] = useState<boolean>(false)
    const [serverError, setServerError] = useState<{ status: number, message: string }>()
    const [audit, setAudit] = useState<Audit[]>()
    const [auditError, setAuditError] = useState<string>()
    const [waiting, setWaiting] = useState<string>()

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

        if (!Number.isInteger(auditId) || auditId <= 0) {
            setAuditError("ID inválido")
            return
        }

        const loadAudit = async () => {
            try {
                setLoading(true)

                const res = await usersApi.getAudit(auditId)

                if (res.ok) {
                    setAudit(res.data.audit)
                    return
                }

                setServerError({
                    status: res.status,
                    message: res.error
                })
            } catch {
                setServerError({
                    status: 0,
                    message: "No se pudo conectar con el servidor. Intentá nuevamente."
                })
            } finally {
                setLoading(false)
            }
        }

        loadAudit()
    }, [status, data, router, auditId])

    const handleActivateSuspendAccount = async (id: number) => {
        try {
            setWaiting('Porfavor espere...')
            const confirmed = window.confirm('Seguro que desea levantar la suspensión de esta cuenta?')
            if (!confirmed) return
            const res = await usersApi.activateSuspendedAccount(id)
            if (res.ok) {
                router.push('/admin/suspended-accounts?page=1')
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
            setWaiting('')
        }
    }

    if (status === 'loading' || loading) {
        return <p>Cargando...</p>
    }

    if (status === 'unauthenticated' || data?.user.role !== 'superAdmin') {
        return null
    }

    if (auditError) {
        return <ServerErrorPage message={auditError} />
    }

    if (serverError) {
        return <ServerErrorPage message={serverError.message} />
    }

    if (audit && audit.length > 0) return (
        <main className="audit-page">
            <section className="audit-panel">
                <header className="audit-header">
                    <h1>Auditoría de usuario</h1>
                    <p>{audit[0]?.jobInfo.author}</p>
                    <span>{audit.length} suspensiones registradas</span>
                </header>

                <div className="audit-list">
                    {audit.map((a, index) => (
                        <article className="audit-card" key={a.id}>
                            <div className="audit-card-header">
                                <h2>Suspensión {index + 1}</h2>
                                <span className="audit-status">Suspendida</span>
                            </div>

                            <div className="audit-card-content">
                                <section className="audit-job">
                                    <h3>Oferta laboral</h3>
                                    <h4>{a.jobInfo.title}</h4>
                                    <p>{a.jobInfo.description}</p>
                                    <span>Autor: {a.jobInfo.author}</span>
                                    <span>
                                        Publicada: {new Date(a.jobInfo.createdAt).toLocaleDateString('es-AR')}
                                    </span>
                                </section>

                                <section className="audit-suspension">
                                    <h3>Datos de suspensión</h3>
                                    <p>{a.suspensionInfo.reason}</p>
                                    <span>Realizada por: {a.suspensionInfo.by}</span>
                                    <span>
                                        Fecha: {new Date(a.suspensionInfo.date).toLocaleDateString('es-AR')}
                                    </span>
                                </section>
                            </div>
                        </article>
                    ))}
                </div>

                {waiting ? (
                    <p>{waiting}</p>
                ) : (
                    <footer className="audit-actions">
                        <button
                            className="audit-reactivate"
                            onClick={() => handleActivateSuspendAccount(auditId)}
                        >
                            Levantar suspensión
                        </button>

                        <button
                            className="audit-back"
                            onClick={() => router.push('/admin/suspended-accounts?page=1')}
                        >
                            Volver
                        </button>
                    </footer>
                )}

            </section>
        </main>
    )
}

export default SuspensionAuditPage
