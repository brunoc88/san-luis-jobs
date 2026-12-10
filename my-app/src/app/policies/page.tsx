
import styles from "./PrivacyPage.module.css"

const CONTACT_EMAIL = "REEMPLAZAR_POR_CORREO_REAL"

const PrivacyPage = () => {
    return (
        <main className={styles.privacyPage}>
            <header className={styles.header}>
                <h1>Política de privacidad</h1>

                <p>
                    En San Luis Jobs nos comprometemos a proteger la
                    información personal de nuestros usuarios y a
                    utilizarla de manera responsable.
                </p>

                <p>
                    Esta política explica qué información recopilamos,
                    cómo la utilizamos y qué medidas adoptamos para
                    protegerla.
                </p>
            </header>

            <div className={styles.privacyContent}>
                <section className={styles.privacySection}>
                    <h2>01. Información que recopilamos</h2>
                    <p>
                        Para utilizar San Luis Jobs, los usuarios pueden
                        proporcionar información personal durante el
                        registro y el uso de la plataforma.
                    </p>
                    <ul>
                        <li>Dirección de correo electrónico.</li>
                        <li>Nombre de usuario.</li>
                        <li>Contraseña, cuando se utiliza el registro tradicional.</li>
                        <li>Fotografía de perfil.</li>
                        <li>Currículum vitae (CV).</li>
                        <li>Descripción y demás información que el usuario decida incorporar a su perfil.</li>
                        <li>Información relacionada con publicaciones y postulaciones laborales.</li>
                    </ul>
                </section>

                <section className={styles.privacySection}>
                    <h2>02. Uso de la información</h2>
                    <p>
                        La información recopilada se utiliza para
                        proporcionar y mantener las funcionalidades
                        de San Luis Jobs.
                    </p>
                    <ul>
                        <li>Crear y administrar cuentas de usuario.</li>
                        <li>Gestionar perfiles y preferencias de privacidad.</li>
                        <li>Publicar y administrar ofertas laborales.</li>
                        <li>Registrar y gestionar postulaciones.</li>
                        <li>Enviar notificaciones y comunicaciones relacionadas con la plataforma.</li>
                        <li>Gestionar medidas administrativas, reclamos y revisiones de cuentas.</li>
                    </ul>
                </section>

                <section className={styles.privacySection}>
                    <h2>03. Perfiles y visibilidad</h2>
                    <p>
                        Los perfiles requieren que el visitante haya
                        iniciado sesión para poder ser consultados.
                        Las ofertas laborales, en cambio, pueden
                        visualizarse sin iniciar sesión, aunque para
                        interactuar con ellas es necesario contar
                        con una cuenta.
                    </p>
                    <p>
                        Por defecto, los perfiles se configuran como
                        públicos dentro de la plataforma. Cada usuario
                        puede modificar esta preferencia cuando lo desee.
                    </p>
                    <p>
                        Cuando un perfil está configurado como privado,
                        otros usuarios autenticados solamente podrán
                        visualizar la fotografía, el nombre de usuario
                        y el aviso de privacidad correspondiente.
                    </p>
                    <p>
                        Cuando un perfil está configurado como público,
                        podrá mostrar información adicional, como el
                        correo electrónico, la descripción y las
                        publicaciones del usuario.
                    </p>
                    <p>
                        Los trabajos guardados por un usuario solamente
                        pueden ser consultados por el propietario de
                        esa cuenta.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>04. Postulaciones y currículum vitae</h2>
                    <p>
                        Para postularse a una oferta laboral es
                        obligatorio contar con un currículum vitae
                        cargado en la cuenta.
                    </p>
                    <p>
                        Al realizar una postulación, San Luis Jobs
                        registra la relación entre el usuario y la
                        publicación correspondiente. Este registro
                        permite evitar postulaciones repetidas a una
                        misma oferta.
                    </p>
                    <p>
                        El responsable de la publicación recibe una
                        notificación por correo electrónico con
                        información sobre la postulación y un enlace
                        para consultar y descargar el CV.
                    </p>
                    <p>
                        El CV permanece asociado a la cuenta del
                        usuario. Cuando se reemplaza por uno nuevo,
                        el archivo anterior se elimina de Cloudinary
                        y se actualiza su referencia en la base de datos.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>05. Almacenamiento y servicios externos</h2>
                    <p>
                        San Luis Jobs utiliza servicios externos para
                        proporcionar determinadas funcionalidades.
                        Entre ellos:
                    </p>
                    <ul>
                        <li>
                            <strong>Neon:</strong> servicio utilizado
                            para alojar la base de datos de la aplicación.
                        </li>
                        <li>
                            <strong>Cloudinary:</strong> servicio utilizado
                            para gestionar archivos multimedia, como
                            fotografías y currículums.
                        </li>
                        <li>
                            <strong>Google OAuth:</strong> servicio que
                            permite registrarse e iniciar sesión mediante
                            una cuenta de Google.
                        </li>
                    </ul>
                    <p>
                        Al utilizar el acceso mediante Google, se
                        almacena la información necesaria para crear
                        y administrar la cuenta dentro de San Luis Jobs.
                    </p>
                    <p>
                        Estos servicios pueden procesar información
                        necesaria para proporcionar sus funcionalidades,
                        de acuerdo con sus respectivas condiciones
                        y políticas de privacidad.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>06. Seguridad de la información</h2>
                    <p>
                        San Luis Jobs implementa diferentes mecanismos
                        de protección para reducir los riesgos de
                        acceso no autorizado a las cuentas y a la
                        información almacenada.
                    </p>
                    <ul>
                        <li>Las contraseñas se almacenan mediante mecanismos de hash.</li>
                        <li>Se utilizan sesiones autenticadas mediante tokens firmados.</li>
                        <li>Se comprueba la existencia y el estado de las cuentas en el servidor.</li>
                        <li>Se verifican los roles y permisos necesarios para determinadas acciones.</li>
                        <li>Las rutas y funcionalidades privadas cuentan con controles de acceso.</li>
                    </ul>
                    <p>
                        La implementación de estas medidas no garantiza
                        que ningún incidente de seguridad pueda ocurrir.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>07. Sesiones de usuario</h2>
                    <p>
                        Las sesiones tienen una duración de hasta un
                        mes. Si el usuario no cierra su sesión, esta
                        podrá permanecer activa durante dicho período,
                        de acuerdo con el funcionamiento del sistema
                        de autenticación.
                    </p>
                    <p>
                        El usuario puede cerrar su sesión voluntariamente
                        desde las opciones disponibles en la plataforma.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>08. Conservación y desactivación de cuentas</h2>
                    <p>
                        La desactivación voluntaria de una cuenta o
                        su suspensión como consecuencia del sistema
                        de penalizaciones no implica la eliminación
                        física inmediata de toda la información
                        almacenada.
                    </p>
                    <p>
                        Determinados datos y registros pueden conservarse
                        para gestionar solicitudes de reactivación,
                        realizar auditorías, revisar decisiones
                        administrativas y evaluar posibles errores
                        o situaciones injustificadas.
                    </p>
                    <p>
                        Los registros de publicaciones y postulaciones
                        anteriores a la desactivación también pueden
                        permanecer almacenados.
                    </p>
                    <p>
                        Los plazos y criterios definitivos de conservación
                        y eliminación de información se encuentran
                        sujetos a revisión.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>09. Acceso a la información</h2>
                    <p>
                        El acceso a la información se encuentra
                        condicionado por las funcionalidades y
                        permisos disponibles dentro de la plataforma.
                    </p>
                    <p>
                        Los administradores y superadministradores
                        pueden consultar la información que el servidor
                        les proporciona según sus permisos, como el
                        correo electrónico, nombre de usuario, estado
                        de la cuenta y rol.
                    </p>
                    <p>
                        El propietario del sitio puede acceder
                        directamente a la información almacenada
                        en la base de datos para tareas de gestión,
                        mantenimiento y auditoría.
                    </p>
                    <p>
                        La información podrá ser comunicada a
                        autoridades competentes cuando exista
                        un requerimiento legal válido u otra
                        obligación legal aplicable.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>10. Solicitudes relacionadas con los datos</h2>
                    <p>
                        Los usuarios pueden comunicarse con San Luis
                        Jobs para realizar consultas o presentar
                        solicitudes relacionadas con su información
                        personal.
                    </p>
                    <p>
                        Actualmente, las solicitudes de reactivación
                        de cuentas desactivadas o suspendidas se
                        evalúan individualmente.
                    </p>
                    <p>
                        Las solicitudes excepcionales de eliminación
                        de información también podrán ser evaluadas
                        teniendo en cuenta las circunstancias del
                        caso y las obligaciones aplicables.
                    </p>
                </section>

                <section className={styles.privacySection}>
                    <h2>11. Modificaciones de esta política</h2>
                    <p>
                        San Luis Jobs podrá actualizar esta Política
                        de privacidad cuando se incorporen nuevas
                        funcionalidades, se modifiquen los procesos
                        de tratamiento de información o resulte
                        necesario realizar ajustes.
                    </p>
                    <p>
                        Las modificaciones serán publicadas en esta
                        misma sección para que los usuarios puedan
                        consultar su contenido actualizado.
                    </p>
                </section>

                <section className={styles.emailSection}>
                    <h2>12. Contacto</h2>
                    <p>
                        Si tenés consultas sobre esta Política de
                        privacidad o sobre el tratamiento de tu
                        información personal, podés comunicarte
                        con nuestro equipo.
                    </p>
                    <a href={`mailto:${CONTACT_EMAIL}`}>
                        {CONTACT_EMAIL}
                    </a>
                </section>
            </div>

            <footer className={styles.footer}>
                <p>
                    Tu información merece un tratamiento responsable.
                </p>
                <span>San Luis Jobs</span>
            </footer>
        </main>
    )
}

export default PrivacyPage
