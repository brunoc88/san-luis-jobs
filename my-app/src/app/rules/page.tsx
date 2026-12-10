
import styles from "./RulesPage.module.css"

const RulesPage = () => {
    return (
        <main className={styles.rulesPage}>
            <header className={styles.header}>
                <h1>Reglas de la comunidad</h1>
                <p>
                    San Luis Jobs busca ofrecer un espacio confiable
                    para publicar y encontrar oportunidades laborales.
                </p>
                <p>
                    Para contribuir a mantener una comunidad segura,
                    todos los usuarios deberán respetar las siguientes reglas.
                </p>
            </header>

            <div className={styles.rulesContent}>
                <section className={styles.ruleSection}>
                    <h2>01. Denuncia de publicaciones</h2>
                    <ul>
                        <li>
                            Todos los usuarios pueden denunciar cualquier
                            propuesta laboral que consideren engañosa.
                        </li>
                        <li>
                            Cada usuario podrá denunciar una misma
                            publicación una sola vez.
                        </li>
                        <li>
                            Las denuncias recibidas serán incorporadas a
                            un listado para su revisión por parte del equipo
                            de administración.
                        </li>
                        <li>
                            Realizar una denuncia no implica la suspensión
                            automática de una publicación ni una penalización
                            para el usuario denunciado.
                        </li>
                    </ul>
                </section>

                <section className={styles.ruleSection}>
                    <h2>02. Suspensión de publicaciones</h2>
                    <ul>
                        <li>
                            Las suspensiones solamente podrán ser aplicadas
                            por el equipo de administración luego de evaluar
                            la publicación denunciada.
                        </li>
                        <li>
                            Si se determina que una propuesta laboral es
                            engañosa, será suspendida y pasará a estado inactivo.
                        </li>
                        <li>
                            Una publicación suspendida dejará de estar
                            disponible y no podrá ser recuperada, incluso
                            si posteriormente se acepta un reclamo del
                            usuario responsable.
                        </li>
                    </ul>
                </section>

                <section className={styles.ruleSection}>
                    <h2>03. Sistema de penalizaciones</h2>
                    <ul>
                        <li>
                            San Luis Jobs utiliza un sistema de penalizaciones
                            que contempla un máximo de cinco suspensiones
                            por cuenta.
                        </li>
                        <li>
                            Cada publicación suspendida por una infracción
                            confirmada sumará una penalización a la cuenta
                            responsable.
                        </li>
                        <li>
                            Al alcanzar cinco penalizaciones, la cuenta
                            será desactivada automáticamente.
                        </li>
                        <li>
                            Al desactivarse la cuenta, todas las publicaciones
                            asociadas serán eliminadas.
                        </li>
                    </ul>
                </section>

                <section className={styles.ruleSection}>
                    <h2>04. Derecho a réplica</h2>
                    <ul>
                        <li>
                            Todo usuario podrá presentar un reclamo si
                            considera que una suspensión de publicación
                            o de cuenta fue aplicada por error.
                        </li>
                        <li>
                            El equipo de administración evaluará los
                            argumentos y antecedentes correspondientes.
                        </li>
                        <li>
                            Si se determina que el usuario tiene razón,
                            su cuenta podrá ser reactivada.
                        </li>
                        <li>
                            La reactivación de una cuenta no implica la
                            recuperación de las publicaciones que hayan
                            sido suspendidas o eliminadas.
                        </li>
                        <li>
                            Para agilizar la resolución de estos casos,
                            se recomienda contactar directamente al equipo
                            de San Luis Jobs mediante correo electrónico.
                            También se podrá utilizar el formulario de
                            Feedback disponible en el sitio.
                        </li>
                    </ul>
                </section>

                <section className={styles.ruleSection}>
                    <h2>05. Notificaciones</h2>
                    <ul>
                        <li>
                            Los usuarios recibirán una notificación por
                            correo electrónico cuando una de sus
                            publicaciones sea suspendida.
                        </li>
                        <li>
                            También serán notificados cuando su cuenta
                            sea desactivada o reactivada.
                        </li>
                        <li>
                            Estas comunicaciones tienen como finalidad
                            mantener informados a los usuarios sobre las
                            medidas que afecten sus publicaciones y cuentas.
                        </li>
                    </ul>
                </section>
            </div>

            <footer className={styles.footer}>
                <p>
                    Gracias por contribuir a una comunidad laboral
                    más confiable.
                </p>
                <span>San Luis Jobs</span>
            </footer>
        </main>
    )
}

export default RulesPage
