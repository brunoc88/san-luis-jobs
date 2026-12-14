
import { useState } from "react"
import { signOut, useSession } from "next-auth/react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { getLogoutRedirect } from "@/lib/utils/auth/logout.utils"
import styles from "./navbar.module.css"

const NavBar = ({ children }: { children: React.ReactNode }) => {
    const { data: session, status } = useSession()
    const router = useRouter()
    const pathname = usePathname()

    const [sidebarOpen, setSidebarOpen] = useState(false)
    const [adminMenuOpen, setAdminMenuOpen] = useState(false)

    const isAdmin =
        session?.user.role === "admin" ||
        session?.user.role === "superAdmin"

    const hideLoginButton = [
        "/auth/login",
        "/auth/forgot-password",
        "/auth/reset-password/",
        "/auth/confirm/"
    ].some((path) =>
        path.endsWith("/")
            ? pathname.startsWith(path)
            : pathname === path
    )

    return (
        <>
            <nav className={styles.navbar}>
                <Link href="/" className={styles.logo}>
                    <img src="/logo.png" alt="San Luis Jobs" />
                </Link>

                {status === "loading" ? null : status === "authenticated" ? (
                    <button
                        className={styles.profileButton}
                        onClick={() => setSidebarOpen(!sidebarOpen)}
                        aria-expanded={sidebarOpen}
                        aria-label="Abrir menú de usuario"
                    >
                        <img
                            src={session.user.pic || "/default-avatar.png"}
                            alt=""
                            className={styles.profilePic}
                        />
                        <span>{session.user.name}</span>
                    </button>
                ) : (
                    !hideLoginButton && (
                        <button
                            className={styles.logoutButton}
                            onClick={() => router.push(`/auth/login?callbackUrl=${encodeURIComponent(pathname)}`)}
                        >
                            Iniciar sesión
                        </button>
                    )
                )}
            </nav>

            {sidebarOpen && session?.user.id && (
                <>
                    <div
                        className={styles.sidebarOverlay}
                        onClick={() => setSidebarOpen(false)}
                    />

                    <aside className={styles.sidebar}>
                        <button
                            className={styles.closeButton}
                            onClick={() => {
                                setSidebarOpen(false)
                                setAdminMenuOpen(false)
                            }}
                            aria-label="Cerrar menú"
                        >
                            ×
                        </button>

                        <div className={styles.sidebarUser}>
                            <img
                                src={session.user.pic || "/default-avatar.png"}
                                alt=""
                                className={styles.sidebarPic}
                            />
                            <span>{session.user.name}</span>
                        </div>

                        <nav className={styles.sidebarOptions}>
                            <Link
                                href={`/user/${session.user.name}`}
                                onClick={() => setSidebarOpen(false)}
                            >
                                Perfil
                            </Link>

                            {isAdmin && (
                                <div className={styles.adminSection}>
                                    <button
                                        className={styles.adminButton}
                                        onClick={() => setAdminMenuOpen(!adminMenuOpen)}
                                        aria-expanded={adminMenuOpen}
                                    >
                                        Administración
                                        <span>{adminMenuOpen ? "−" : "+"}</span>
                                    </button>

                                    {adminMenuOpen && (
                                        <div className={styles.adminSubmenu}>
                                            <Link href="/admin/complaints" onClick={() => setSidebarOpen(false)}>
                                                Quejas
                                            </Link>

                                            <Link href="/admin/feedbacks" onClick={() => setSidebarOpen(false)}>
                                                Opinionens
                                            </Link>

                                            <Link href="/admin/locations" onClick={() => setSidebarOpen(false)}>
                                                Locaciones
                                            </Link>

                                            <Link href="/admin/accounts" onClick={() => setSidebarOpen(false)}>
                                                Cuentas
                                            </Link>

                                            {session.user.role === 'superAdmin' &&
                                                <Link href="/admin/suspended-accounts" onClick={() => setSidebarOpen(false)}>
                                                    Cuentas Suspendidas
                                                </Link>
                                            }

                                            <Link href="/admin/accounts" onClick={() => setSidebarOpen(false)}>
                                                Reglas
                                            </Link>


                                        </div>
                                    )}
                                </div>
                            )}

                            <Link href="/rules" onClick={() => setSidebarOpen(false)}>
                                Reglas
                            </Link>

                            <Link href="/policies" onClick={() => setSidebarOpen(false)}>
                                Políticas del sitio
                            </Link>

                            <Link href="/admin/accounts" onClick={() => setSidebarOpen(false)}>
                                Términos y condiciones
                            </Link>
                            
                            <Link href="/contact" onClick={() => setSidebarOpen(false)}>
                                Contacto
                            </Link>

                            <Link href="/feedback" onClick={() => setSidebarOpen(false)}>
                                Dejar opinión
                            </Link>

                        </nav>

                        <button
                            className={styles.sidebarLogout}
                            onClick={() => signOut({
                                callbackUrl: getLogoutRedirect(pathname)
                            })}
                        >
                            Salir
                        </button>
                    </aside>
                </>
            )}

            {children}
        </>
    )
}

export default NavBar
