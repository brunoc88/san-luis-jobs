
"use client"

import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"

import userRegisterSchema from "@/lib/schemas/user/user.registerSchema"

import { UserRegisterFormDto } from "@/types/user/user.register.type"
import { UserRegisterOptions } from "@/types/user/userRegisterOptions"

import { useRouter } from "next/navigation"

import { usersApi } from "@/lib/api/users/users"
import handleError from "@/lib/errors/handleErrors"
import createUserFormData from "@/lib/api/users/createUserFormData"

import UserInputs from "@/components/user/userInputs"

import styles from "@/components/user/userRegister.module.css"
import GuestOnly from "@/components/auth/GuestOnly"

const UserRegisterForm = () => {

    const [userOptions, setUserOptions] = useState<UserRegisterOptions>({
        pic: false,
        cv: false,
        description: false
    })

    const [serverError, setServerError] = useState<{
        status: number
        message: string
    }>({
        status: 0,
        message: ""
    })

    const [isLoading, setIsLoading] = useState(false)
    const [isRegistered, setIsRegistered] = useState(false)
    const [showTerms, setShowTerms] = useState(false)

    const [pendingData, setPendingData] =
        useState<UserRegisterFormDto | null>(null)

    const {
        register,
        handleSubmit,
        reset,
        formState: { errors }
    } = useForm<UserRegisterFormDto>({
        resolver: zodResolver(userRegisterSchema),
        defaultValues: {
            email: "",
            username: "",
            password: "",
            password2: "",
            description: ""
        }
    })

    const router = useRouter()

    const handleRegisterUser = async (data: UserRegisterFormDto) => {
        try {
            setIsLoading(true)

            const formData = createUserFormData(data)

            const result = await usersApi.registerUser(formData)

            if (!result.ok) {
                const error = handleError(result.status, result.error)
                setServerError(error)
                return
            }

            setIsRegistered(true)

        } catch (error) {
            setServerError({
                status: 0,
                message: "No se pudo conectar con el servidor. Intentá nuevamente."
            })
        } finally {
            setIsLoading(false)
        }
    }

    const handleOpenTerms = (data: UserRegisterFormDto) => {
        setPendingData(data)
        setShowTerms(true)
    }

    const handleAcceptTerms = () => {
        if (!pendingData) return

        setShowTerms(false)
        handleRegisterUser(pendingData)
        setPendingData(null)
    }

    const handleRejectTerms = () => {
        setShowTerms(false)
        setPendingData(null)
        router.push("/auth/login")
    }

    if (isRegistered) {
        return (
            <div className={styles.registerPage}>
                <div className={styles.registerSuccess}>
                    <h1>¡Cuenta creada!</h1>
                    <p>
                        Revisá tu casilla de correo para activar tu cuenta.
                    </p>
                    <button
                        type="button"
                        onClick={() => router.push("/auth/login")}
                    >
                        Ir al login
                    </button>
                </div>
            </div>
        )
    }

    return (
        <GuestOnly>
            <div className={styles.registerPage}>

                <h1 className={styles.registerTitle}>
                    Crea tu cuenta y empieza
                    <br />
                    a buscar y ofrecer empleo
                </h1>

                <form
                    className={styles.registerForm}
                    onSubmit={handleSubmit(handleOpenTerms)}
                >
                    {isLoading ? (
                        <div className={styles.loading}>
                            <p>Creando tu cuenta...</p>
                        </div>
                    ) : (
                        <UserInputs
                            serverError={serverError}
                            errors={errors}
                            register={register}
                            reset={reset}
                            setUserOptions={setUserOptions}
                            userOptions={userOptions}
                        />
                    )}
                </form>

                {showTerms && (
                    <div className={styles.termsOverlay}>
                        <div
                            className={styles.termsModal}
                            role="dialog"
                            aria-modal="true"
                            aria-labelledby="termsTitle"
                        >
                            <h2 id="termsTitle">Términos y condiciones</h2>

                            <p>
                                Antes de crear tu cuenta, debés leer y aceptar
                                los términos de San Luis Jobs.
                            </p>

                            <div className={styles.termsContent}>

                                <h3>1. Aceptación de los términos y requisitos de uso</h3>
                                <p>
                                    Los presentes términos regulan el acceso y utilización
                                    de San Luis Jobs. Al registrarse, el usuario declara
                                    haber leído y aceptado estos términos, las reglas
                                    del sitio y las políticas aplicables.
                                </p>
                                <p>
                                    La aceptación es obligatoria para crear una cuenta.
                                    El usuario debe contar con capacidad legal para
                                    utilizar los servicios conforme a la legislación vigente.
                                </p>

                                <h3>2. Registro, cuentas y responsabilidades del usuario</h3>
                                <p>
                                    El usuario debe proporcionar información verdadera,
                                    completa y actualizada.
                                </p>
                                <p>
                                    Es responsable de mantener la confidencialidad de
                                    sus credenciales, proteger su cuenta y comunicar
                                    cualquier uso no autorizado del que tenga conocimiento.
                                </p>
                                <p>
                                    Las cuentas son personales e intransferibles.
                                    El usuario puede solicitar su baja mediante los
                                    mecanismos disponibles en la plataforma.
                                </p>

                                <h3>3. Servicios ofrecidos por San Luis Jobs</h3>
                                <p>
                                    San Luis Jobs es una plataforma digital que conecta
                                    personas que buscan empleo con usuarios que publican
                                    oportunidades laborales.
                                </p>
                                <p>
                                    Permite crear cuentas, publicar ofertas, consultar
                                    empleos, postularse, guardar publicaciones y utilizar
                                    las demás funcionalidades disponibles.
                                </p>
                                <p>
                                    San Luis Jobs actúa como intermediario tecnológico.
                                    No es una agencia de empleo ni participa directamente
                                    en las contrataciones. Tampoco garantiza entrevistas
                                    o contrataciones.
                                </p>
                                <p>
                                    Durante la versión actual, las funcionalidades
                                    disponibles son gratuitas.
                                </p>

                                <h3>4. Publicaciones, postulaciones e interacción entre usuarios</h3>
                                <p>
                                    Quienes publican ofertas son responsables de que
                                    la información sea verdadera, legítima y actualizada.
                                </p>
                                <p>
                                    Los postulantes son responsables de la información
                                    y documentación que proporcionan, incluido su CV.
                                </p>
                                <p>
                                    La comunicación, negociación y los acuerdos laborales
                                    corresponden directamente a las partes involucradas.
                                </p>
                                <p>
                                    San Luis Jobs puede revisar publicaciones, pero no
                                    garantiza que todas las ofertas o usuarios hayan
                                    sido verificados previamente.
                                </p>

                                <h3>5. Moderación, denuncias, suspensiones y cancelaciones</h3>
                                <p>
                                    Los usuarios pueden denunciar publicaciones que
                                    consideren sospechosas. Las denuncias no producen
                                    una suspensión automática.
                                </p>
                                <p>
                                    Los administradores podrán revisar las denuncias
                                    y adoptar medidas ante incumplimientos de las reglas.
                                </p>
                                <p>
                                    Al alcanzar cinco suspensiones de publicaciones,
                                    una cuenta será desactivada y sus publicaciones
                                    asociadas quedarán inactivas, conforme a las reglas.
                                </p>
                                <p>
                                    Los usuarios pueden presentar apelaciones.
                                    La aceptación de una apelación no implica la
                                    restauración de publicaciones suspendidas o eliminadas.
                                </p>

                                <h3>6. Privacidad, datos personales y seguridad</h3>
                                <p>
                                    San Luis Jobs recopila y utiliza información personal
                                    para prestar sus servicios, administrar cuentas,
                                    gestionar publicaciones y postulaciones y facilitar
                                    comunicaciones.
                                </p>
                                <p>
                                    Los CV, imágenes y demás archivos se utilizan conforme
                                    a las funcionalidades disponibles y a la Política
                                    de privacidad.
                                </p>
                                <p>
                                    La plataforma implementa medidas razonables de seguridad,
                                    aunque ningún sistema puede garantizar protección
                                    absoluta frente a todos los incidentes.
                                </p>

                                <h3>7. Responsabilidad y disponibilidad del servicio</h3>
                                <p>
                                    San Luis Jobs procura mantener sus servicios disponibles,
                                    pero pueden existir interrupciones por mantenimiento,
                                    actualizaciones o inconvenientes técnicos.
                                </p>
                                <p>
                                    La plataforma no garantiza la exactitud, legitimidad
                                    o actualidad de toda la información proporcionada
                                    por los usuarios.
                                </p>
                                <p>
                                    San Luis Jobs no participa directamente en las
                                    negociaciones, decisiones de contratación ni relaciones
                                    laborales entre empleadores y postulantes.
                                </p>
                                <p>
                                    Estas disposiciones no excluyen las responsabilidades
                                    que legalmente correspondan a la plataforma.
                                </p>

                                <h3>8. Modificaciones, vigencia y legislación aplicable</h3>
                                <p>
                                    San Luis Jobs podrá modificar estos términos por
                                    razones operativas, técnicas, legales o relacionadas
                                    con la evolución de sus servicios.
                                </p>
                                <p>
                                    Los cambios podrán comunicarse mediante la plataforma
                                    o los medios de contacto disponibles. Las modificaciones
                                    sustanciales podrán requerir una nueva aceptación.
                                </p>
                                <p>
                                    Estos términos se interpretarán conforme a las leyes
                                    de la República Argentina, respetando los derechos
                                    irrenunciables que correspondan a los usuarios.
                                </p>

                            </div>

                            <div className={styles.termsActions}>
                                <button
                                    type="button"
                                    onClick={handleAcceptTerms}
                                >
                                    Acepto
                                </button>

                                <button
                                    type="button"
                                    onClick={handleRejectTerms}
                                >
                                    No acepto
                                </button>
                            </div>
                        </div>
                    </div>
                )}

            </div>
        </GuestOnly>
    )
}

export default UserRegisterForm
