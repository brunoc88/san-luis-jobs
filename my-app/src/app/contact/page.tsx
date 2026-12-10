
import styles from "./ContactPage.module.css"

const CONTACT_EMAIL = "REEMPLAZAR_POR_CORREO_REAL"

const ContactPage = () => {
    return (
        <main className={styles.contactPage}>
            <header className={styles.header}>
                <h1>Contacto</h1>
                <p>
                    Estamos para ayudarte. Si tenés alguna consulta,
                    inconveniente o necesitás comunicarte con nuestro
                    equipo, podés hacerlo a través de los siguientes medios.
                </p>
            </header>

            <div className={styles.contactContent}>
                <section className={styles.contactSection}>
                    <h2>01. Consultas generales</h2>
                    <p>
                        Si tenés dudas sobre el funcionamiento de San Luis
                        Jobs o necesitás ayuda con tu cuenta, podés
                        comunicarte con nosotros por correo electrónico.
                    </p>
                </section>

                <section className={styles.contactSection}>
                    <h2>02. Reclamos sobre publicaciones o cuentas</h2>
                    <p>
                        Si considerás que una publicación o una cuenta fue
                        suspendida por error, podés contactarnos para
                        presentar tu reclamo. Te recomendamos explicar
                        brevemente la situación y aportar la información
                        necesaria para que podamos revisarla.
                    </p>
                </section>

                <section className={styles.contactSection}>
                    <h2>03. Sugerencias y opiniones</h2>
                    <p>
                        ¿Tenés alguna idea para mejorar San Luis Jobs?
                        Nos interesa conocer tu opinión. Podés compartir
                        tus sugerencias a través del apartado de Feedback
                        disponible en el sitio.
                    </p>
                </section>

                <section className={styles.emailSection}>
                    <h2>Correo electrónico</h2>
                    <a href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL}
                    </a>
                    <p>
                        Podés utilizar este canal para consultas generales
                        y reclamos relacionados con el funcionamiento
                        de la plataforma.
                    </p>
                </section>
            </div>

            <footer className={styles.footer}>
                <p>Conectando oportunidades laborales en San Luis.</p>
                <span>San Luis Jobs</span>
            </footer>
        </main>
    )
}

export default ContactPage
