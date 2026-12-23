'use client'
import { useForm } from 'react-hook-form'
import { zodResolver } from "@hookform/resolvers/zod"
import LoginSchema from "@/lib/schemas/auth/login.schema"
import { AuthorizeInput } from '@/types/auth/user.auth.types'
import { signIn } from "next-auth/react"
import { useRouter, useSearchParams } from "next/navigation"
import { Suspense, useState } from 'react'
import styles from "./login.module.css"
import Link from 'next/link'
import GuestOnly from '@/components/auth/GuestOnly'

const LoginPageContent = () => {
    const [loginError, setLoginError] = useState<string>("")
    const router = useRouter()
    const searchParams = useSearchParams()
    const callbackUrl = searchParams.get("callbackUrl") || "/"
    const {
        register,
        handleSubmit,
        formState: { errors }
    } = useForm({
        resolver: zodResolver(LoginSchema)
    })

    const handleLogin = async (data: AuthorizeInput) => {
        setLoginError('')

        try {
            const result = await signIn("credentials", {
                user: data.user,
                password: data.password,
                redirect: false
            })

            if (result?.error === "RATE_LIMIT") {
                setLoginError("Demasiados intentos. Intente nuevamente más tarde.")
                return
            }

            if (result?.ok) {
                router.push(callbackUrl)
            } else {
                setLoginError("Credenciales inválidas")
            }
        } catch {
            setLoginError(
                "No se pudo conectar con el servidor. Intentá nuevamente."
            )
        }
    }
    return (
        <GuestOnly redirectTo={callbackUrl}>
            <div className={styles.loginPage}>

                <div className={styles.loginPresentation}>
                    <h1>Busca y ofrece trabajo de forma fácil y rápida</h1>
                </div>

                <form className={styles.loginForm} onSubmit={handleSubmit(handleLogin)}>

                    <div className={styles.loginError}>
                        {loginError}
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            className={styles.loginInput}
                            type="text"
                            {...register("user")}
                            placeholder="Ingrese un email o nombre de usuario"
                        />

                        {errors.user && (
                            <span className={styles.inputError}>
                                {errors.user.message}
                            </span>
                        )}
                    </div>

                    <div className={styles.inputGroup}>
                        <input
                            className={styles.loginInput}
                            type="password"
                            {...register("password")}
                            placeholder="Password"
                        />

                        {errors.password && (
                            <span className={styles.inputError}>
                                {errors.password.message}
                            </span>
                        )}
                    </div>

                    <button
                        className={styles.googleButton}
                        type="button"
                        onClick={() => signIn("google", { callbackUrl })}
                    >
                        Continuar con Google
                    </button>

                    <div className={styles.forgotPassword}>

                        <Link href="/auth/forgot-password" className={styles.confirmButton}>
                            <p>¿Olvidaste tu password?</p>
                        </Link>

                    </div>

                    <div className={styles.loginActions}>
                        <button type="submit">Ingresar</button>
                        <button type="button" onClick={() => { router.push('/auth/register') }}>Registrarse</button>
                    </div>

                </form>

            </div>
        </GuestOnly>
    )
}

const LoginPage = () => {
    return (
        <Suspense fallback={<p>Cargando...</p>}>
            <LoginPageContent />
        </Suspense>
    )
}

export default LoginPage

