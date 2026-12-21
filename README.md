# San Luis Jobs

**Plataforma web de empleo enfocada en conectar empleadores y personas
que buscan trabajo en San Luis, Argentina.**

San Luis Jobs es una aplicación web diseñada para centralizar las
oportunidades laborales de la provincia y simplificar el proceso de
publicación y postulación a empleos.

La plataforma permite a quienes buscan trabajo explorar ofertas,
gestionar sus perfiles y postularse directamente desde el sitio. Por
otro lado, los empleadores pueden publicar y administrar sus ofertas
laborales.

También incorpora herramientas administrativas para gestionar usuarios,
publicaciones y moderar el contenido de la plataforma.

## Funcionalidades principales

### Buscadores de empleo

-   Registro e inicio de sesión.
-   Autenticación mediante credenciales y Google.
-   Gestión del perfil y configuración de privacidad.
-   Exploración y búsqueda de ofertas laborales.
-   Filtrado por jornada, modalidad y localidad.
-   Guardado de ofertas para consultarlas posteriormente.
-   Postulación a empleos directamente desde la plataforma.
-   Carga de CV y foto de perfil.

### Empleadores

-   Creación, edición y gestión de ofertas laborales.
-   Definición de modalidad, jornada y ubicación.
-   Configuración de límites de postulaciones.
-   Gestión del estado de las publicaciones.

### Administración y moderación

-   Control de acceso basado en roles.
-   Gestión de usuarios y publicaciones.
-   Sistema de denuncias de ofertas laborales.
-   Gestión de advertencias y suspensiones.
-   Administración de comentarios y opiniones de usuarios.

## Tecnologías utilizadas

### Frontend

-   Next.js 16
-   React 19
-   TypeScript
-   React Hook Form
-   Zod

### Backend

-   Next.js Route Handlers
-   NextAuth.js
-   Prisma ORM
-   PostgreSQL
-   bcryptjs
-   Nodemailer

### Servicios e integraciones

-   Cloudinary para la gestión de imágenes y archivos.
-   Google OAuth para autenticación.

### Testing

-   Vitest para pruebas automatizadas.
-   dotenv-cli para gestionar las variables de entorno de testing.

### Herramientas

-   Git y GitHub.
-   DBeaver para la administración de la base de datos.

## Arquitectura del backend

El backend está organizado mediante una separación de responsabilidades,
utilizando las siguientes capas:

### 1. Route Handlers (`route.ts`)

Cada endpoint cuenta con su propio archivo `route.ts`, donde se realizan
los controles iniciales de la solicitud:

-   Validación y conversión de parámetros, como identificadores
    numéricos.
-   Verificación de sesión cuando la operación lo requiere.
-   Aplicación de Rate Limiting por usuario autenticado o por dirección
    IP, según corresponda.
-   Validación de los datos recibidos mediante esquemas.
-   Delegación de la operación a la capa de servicios una vez superados
    los controles correspondientes.

### 2. Services

Contienen la lógica de negocio y coordinan las operaciones necesarias
para cada funcionalidad.

### 3. Repositories

Centralizan las operaciones de acceso y persistencia de datos mediante
Prisma ORM.

### 4. Domain

Contiene funciones reutilizables que encapsulan comprobaciones y reglas
específicas del dominio, como la validación de sesiones, permisos,
usuarios activos, publicaciones y ubicaciones.

### 5. Lib

Agrupa utilidades e infraestructura compartida, incluyendo validaciones,
manejo de errores, configuración de Prisma, integración con Cloudinary y
mecanismos de Rate Limiting.

Esta organización permite separar las responsabilidades de cada capa y
mantener una estructura modular para facilitar el mantenimiento y la
evolución del proyecto.

## Manejo de errores

El backend implementa un sistema centralizado de manejo de errores
mediante clases personalizadas y un `errorHandler`.

-   **AppError:** clase base que extiende la clase nativa `Error` y
    permite asociar un mensaje y un código de estado HTTP.
-   **Errores específicos:** clases derivadas de `AppError` para
    representar distintos escenarios:
    -   `BadRequestError`: solicitud inválida (400).
    -   `UnauthorizedError`: acceso no autenticado (401).
    -   `ForbiddenError`: acceso prohibido (403).
    -   `NotFoundError`: recurso no encontrado (404).
    -   `ConflictError`: conflicto o duplicación (409).
-   **errorHandler:** centraliza el tratamiento de excepciones y
    devuelve respuestas JSON con el mensaje y el código HTTP
    correspondiente.
-   **Errores de Prisma:** contempla códigos específicos como `P2002`
    (restricción de unicidad) y `P2025` (registro no encontrado),
    traduciéndolos a respuestas HTTP 409 y 404, respectivamente.

Los errores que no están contemplados explícitamente se responden como
errores internos del servidor (500).

## Validación de datos

La validación de las solicitudes se realiza mediante **Zod**, utilizando
esquemas para comprobar que los datos recibidos cumplan con las reglas y
formatos esperados.

Se validan tanto los datos enviados en las solicitudes como los
parámetros de consulta (`query params`).

Esto permite rechazar entradas inválidas antes de ejecutar la lógica de
negocio y mantener criterios de validación consistentes en los distintos
endpoints.

## Autenticación y autorización

La autenticación se gestiona mediante **NextAuth.js** y los controles de
acceso se distribuyen entre los Route Handlers y la capa de servicios.

-   **Verificación de sesión:** los Route Handlers comprueban que exista
    una sesión cuando la operación requiere un usuario autenticado.
-   **Validación del usuario:** la capa de servicios verifica la
    existencia y las condiciones del usuario antes de ejecutar la
    operación.
-   **Control de permisos:** las operaciones administrativas comprueban
    que el usuario tenga el rol necesario para acceder a ellas.

El sistema utiliza tres roles: `common`, `admin` y `superAdmin`,
permitiendo diferenciar los permisos disponibles según el tipo de
usuario.

## Testing

El proyecto utiliza **Vitest** para ejecutar pruebas automatizadas, con
un enfoque principalmente orientado a pruebas de integración.

Las pruebas permiten evaluar el comportamiento del servidor ante
distintos escenarios y verificar cómo responde frente a diferentes tipos
de solicitudes y situaciones.

Se utilizan variables de entorno específicas para el entorno de testing,
manteniendo separada la configuración de pruebas de la utilizada durante
el desarrollo.

## Enlaces

-   **Aplicación:** Próximamente.
-   **Repositorio:** [San Luis Jobs en
    GitHub](PEGAR_URL_DEL_REPOSITORIO).

## Capturas de pantalla

### Página principal

![Página principal de San Luis Jobs](my-app/doc/screenshots/home.png)

### Detalle de una oferta laboral

![Detalle de una oferta laboral](my-app/doc/screenshots/job-detail.png)

### Inicio de sesión

![Inicio de sesión de San Luis Jobs](my-app/doc/screenshots/login.png)

### Menú de navegación

![Menú de navegación](my-app/doc/screenshots/navigation-menu.png)

### Administración de cuentas

![Panel de administración de
cuentas](my-app/doc/screenshots/admin-accounts.png)
