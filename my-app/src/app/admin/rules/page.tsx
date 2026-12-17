
import styles from "./AdminRulesPage.module.css"

const AdminRulesPage = () => {
    return (
        <main className={styles.page}>
            <article className={styles.container}>
                <header className={styles.header}>
                    <h1>Reglamento para administradores</h1>
                    <p className={styles.updated}>Última actualización: Diciembre de 2026</p>
                    <p className={styles.intro}>
                        El presente reglamento establece las facultades,
                        responsabilidades, obligaciones y restricciones de
                        quienes desempeñan funciones administrativas dentro
                        de San Luis Jobs.
                    </p>
                </header>

                <section className={styles.section}>
                    <h2>1. Introducción</h2>
                    <p>
                        El cargo de administrador implica asumir responsabilidades
                        adicionales relacionadas con la gestión, moderación y
                        mantenimiento de la plataforma. Su finalidad es contribuir
                        al correcto funcionamiento del sitio y garantizar que las
                        reglas de la comunidad se apliquen de manera responsable
                        e imparcial.
                    </p>
                    <p>
                        Ser administrador no otorga privilegios personales ni
                        autoridad sobre otros usuarios. Implica asumir un compromiso
                        adicional con la transparencia, la responsabilidad y el
                        cumplimiento de las normas.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>2. Derechos y actividades del administrador</h2>
                    <p>
                        El administrador conserva los mismos derechos y posibilidades
                        que cualquier usuario común.
                    </p>
                    <ul>
                        <li>Navegar por la plataforma y consultar ofertas laborales.</li>
                        <li>Crear publicaciones de empleo y postularse.</li>
                        <li>Guardar empleos y reportar publicaciones.</li>
                        <li>Enviar opiniones y comentarios.</li>
                        <li>Consultar perfiles de otros usuarios.</li>
                        <li>Modificar sus datos personales y la configuración de su cuenta, excepto su rol.</li>
                    </ul>
                </section>

                <section className={styles.section}>
                    <h2>3. Facultades administrativas</h2>

                    <h3>3.1. Gestión de opiniones y quejas</h3>
                    <ul>
                        <li>Consultar los listados de opiniones y quejas recibidas.</li>
                        <li>
                            Eliminar opiniones y quejas, siempre que no pertenezcan
                            al propio administrador, a otro administrador o a un
                            superadministrador.
                        </li>
                    </ul>

                    <h3>3.2. Gestión de locaciones</h3>
                    <ul>
                        <li>Consultar las locaciones registradas.</li>
                        <li>Crear nuevas locaciones.</li>
                        <li>Editar locaciones existentes.</li>
                        <li>Desactivar locaciones.</li>
                    </ul>

                    <h3>3.3. Gestión de cuentas</h3>
                    <ul>
                        <li>Consultar el listado de cuentas.</li>
                        <li>
                            Activar cuentas inactivas, siempre que no pertenezcan
                            a un superadministrador.
                        </li>
                    </ul>
                    <p>
                        El administrador no puede reactivar cuentas suspendidas
                        ni modificar los roles de otros usuarios.
                    </p>

                    <h3>3.4. Moderación de publicaciones</h3>
                    <ul>
                        <li>
                            Suspender publicaciones laborales cuando se compruebe
                            que incumplen las reglas del sitio.
                        </li>
                        <li>
                            No puede suspender publicaciones creadas por otros
                            administradores o superadministradores.
                        </li>
                    </ul>
                    <p>
                        Toda suspensión realizada queda registrada y asociada
                        al administrador responsable.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>4. Facultades exclusivas del superadministrador</h2>
                    <p>
                        El superadministrador posee las facultades máximas de
                        gestión y control de la plataforma.
                    </p>
                    <ul>
                        <li>Otorgar y revocar roles administrativos.</li>
                        <li>Reactivar cuentas suspendidas.</li>
                        <li>Consultar la auditoría de suspensiones.</li>
                        <li>Revisar las actuaciones de los administradores.</li>
                        <li>Resolver denuncias relacionadas con el comportamiento administrativo.</li>
                    </ul>
                    <p>
                        Ningún administrador tiene autoridad jerárquica por encima
                        del superadministrador.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>5. Conducta y responsabilidades</h2>

                    <h3>5.1. Uso responsable de los privilegios</h3>
                    <p>
                        Los permisos administrativos deben utilizarse exclusivamente
                        para las funciones correspondientes al cargo.
                    </p>
                    <p>Queda prohibido:</p>
                    <ul>
                        <li>Utilizar los permisos para perjudicar deliberadamente a otros usuarios.</li>
                        <li>Favorecer determinadas cuentas mediante privilegios especiales.</li>
                        <li>Dar ventajas de posicionamiento o visibilidad.</li>
                        <li>Utilizar el cargo para obtener beneficios personales.</li>
                        <li>Aprovechar las facultades administrativas para resolver conflictos personales.</li>
                    </ul>

                    <h3>5.2. Imparcialidad</h3>
                    <p>
                        El administrador debe aplicar las reglas del sitio con el
                        mismo criterio para todos los usuarios. Su cargo no lo
                        exime de cumplir las normas de la comunidad.
                    </p>

                    <h3>5.3. Responsabilidad ante infracciones</h3>
                    <p>
                        El administrador debe cumplir sus responsabilidades incluso
                        cuando la infracción involucre a familiares, amistades o
                        personas de su entorno. Las relaciones personales no
                        constituyen un motivo válido para evitar sus obligaciones.
                    </p>

                    <h3>5.4. Verificación de infracciones</h3>
                    <p>
                        Antes de suspender una publicación, el administrador debe
                        revisar y comprobar que exista una infracción a las reglas
                        del sitio.
                    </p>
                    <p>
                        Cada suspensión confirmada incrementa el contador de
                        infracciones de la cuenta. Al alcanzar cinco suspensiones,
                        la cuenta queda inactiva y sus publicaciones también.
                    </p>
                    <p>
                        Las suspensiones deben realizarse con responsabilidad,
                        criterio y evidencia suficiente, evitando decisiones
                        basadas únicamente en sospechas o apreciaciones personales.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>6. Privacidad y confidencialidad</h2>
                    <p>
                        Los administradores pueden configurar la privacidad de
                        sus perfiles de la misma manera que cualquier otro usuario.
                    </p>
                    <p>
                        Sin embargo, el rol administrativo es información interna
                        de la plataforma y no debe exponerse públicamente mediante
                        la interfaz del sitio ni mediante los datos JSON
                        proporcionados al cliente.
                    </p>
                    <p>
                        Los administradores deben mantener discreción y
                        confidencialidad respecto de la información interna a la
                        que tengan acceso debido a sus funciones.
                    </p>
                    <p>
                        La divulgación no autorizada de información podrá dar
                        lugar a una investigación y, cuando corresponda, a las
                        acciones legales pertinentes.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>7. Reclamos e investigaciones sobre administradores</h2>
                    <p>
                        Los usuarios que consideren haber sido perjudicados por
                        una actuación administrativa pueden comunicar la situación
                        mediante:
                    </p>
                    <ul>
                        <li>El formulario de opiniones y feedback de la plataforma.</li>
                        <li>
                            El contacto directo por correo electrónico, para quienes
                            prefieran comunicar el caso de manera privada.
                        </li>
                    </ul>
                    <p>
                        Cuando se reciba una acusación contra un administrador,
                        el superadministrador revisará las evidencias disponibles
                        y evaluará los hechos denunciados.
                    </p>
                    <p>
                        Si se comprueba una conducta indebida, podrá proceder a
                        retirar el rol administrativo correspondiente.
                    </p>
                    <p>
                        La auditoría de suspensiones constituye un mecanismo de
                        consulta para revisar las acciones de moderación registradas.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>8. Pérdida del rol administrativo</h2>
                    <p>
                        El administrador puede solicitar voluntariamente la
                        revocación de su rol en cualquier momento.
                    </p>
                    <p>
                        Asimismo, el superadministrador podrá retirar el cargo
                        cuando existan motivos justificados y se haya revisado
                        la evidencia correspondiente.
                    </p>
                    <p>
                        La pérdida del rol administrativo no implica la
                        desactivación de la cuenta. El usuario conservará su
                        cuenta activa y continuará utilizando la plataforma
                        como usuario común, perdiendo el acceso a las funciones
                        y operaciones exclusivas de administración.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>9. Otorgamiento y aceptación del cargo</h2>
                    <p>
                        El cargo de administrador es voluntario. Ningún usuario
                        está obligado a aceptar una designación administrativa
                        y puede rechazarla libremente.
                    </p>
                    <p>
                        Antes de otorgar el cargo, el superadministrador se
                        comunicará personalmente con el usuario seleccionado
                        para informarle sobre la propuesta y sus responsabilidades.
                    </p>
                    <p>
                        El administrador recibirá una notificación por correo
                        electrónico cuando se le otorgue el rol.
                    </p>
                    <p>
                        El cargo permanecerá vigente hasta que el administrador
                        solicite su revocación o el superadministrador decida
                        retirarlo por motivos justificados.
                    </p>
                    <p>
                        Cuando se produzca una revocación, se procurará una
                        comunicación personal previa y se enviará la correspondiente
                        notificación por correo electrónico.
                    </p>
                </section>

                <section className={styles.section}>
                    <h2>10. Autoridad y disposición final</h2>
                    <p>
                        El superadministrador es la máxima autoridad de San Luis
                        Jobs y posee las facultades finales de gestión, supervisión
                        y administración de la plataforma.
                    </p>
                    <p>
                        Todas las funciones administrativas deben ejercerse con
                        responsabilidad, transparencia y respeto por los usuarios.
                    </p>
                    <p>
                        San Luis Jobs busca mantener una comunicación directa
                        con las personas involucradas antes de realizar
                        modificaciones relacionadas con sus privilegios
                        administrativos, siempre que las circunstancias lo permitan.
                    </p>
                    <p>
                        El presente reglamento tiene como finalidad establecer
                        un marco claro de actuación para quienes colaboran con
                        la administración del sitio y contribuir a una comunidad
                        laboral confiable y transparente.
                    </p>
                </section>

                <footer className={styles.footer}>
                    San Luis Jobs — Reglamento para administradores.
                </footer>
            </article>
        </main>
    )
}

export default AdminRulesPage
