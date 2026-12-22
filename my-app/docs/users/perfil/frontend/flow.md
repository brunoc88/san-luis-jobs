# UserProfilePage

## Descripción

`UserProfilePage` es el componente principal de la página de perfil de un usuario. Se encarga de obtener la información básica del perfil, determinar si el perfil pertenece al usuario autenticado y mostrar las secciones disponibles según la visibilidad del perfil y la identidad del visitante.

También administra los filtros de búsqueda y ordenamiento que se comparten con las listas de empleos creados y guardados.

## Archivos y elementos relacionados

- `UserProfilePage`: componente padre de la página de perfil.
- `usersApi.getUserInfo`: función que solicita la información del perfil al backend.
- `BasicInfo`: type que define los datos básicos utilizados por el componente.
- `UserJobList`: componente que muestra los empleos creados.
- `UserSavedJobsList`: componente que muestra los empleos guardados.
- `ServerErrorPage`: componente mostrado cuando ocurre un error al obtener la información del perfil.

## Type `BasicInfo`

```ts
export type BasicInfo = {
    username:string
    pic:string
    isPublic:boolean
    email?:string
    description?:string
}
```

Define la información básica que consume `UserProfilePage`:

| Propiedad | Tipo | Descripción |
|---|---|---|
| `username` | `string` | Nombre de usuario del perfil. |
| `pic` | `string` | Imagen del perfil. |
| `isPublic` | `boolean` | Indica si el perfil es público. |
| `email` | `string` opcional | Correo electrónico, si está disponible en la respuesta. |
| `description` | `string` opcional | Descripción del perfil, si está disponible en la respuesta. |

## Solicitud de información: `usersApi.getUserInfo`

```ts
getUserInfo: async (username: string) => {
    const res = await fetch(`${url}/username/${username}`, {
        method: 'GET',
        credentials: 'include'
    })

    return handleResponse(res)
},
```

La función realiza una petición HTTP `GET` al endpoint construido con el nombre de usuario recibido.

- **Parámetro:** `username`, nombre de usuario del perfil que se desea consultar.
- **URL:** `${url}/username/${username}`.
- **Método:** `GET`.
- **Credenciales:** `credentials: 'include'`, permite incluir credenciales en la solicitud.
- **Respuesta:** se procesa mediante `handleResponse(res)`.

## Estado administrado por `UserProfilePage`

| Estado | Valor inicial | Propósito |
|---|---|---|
| `me` | `false` | Indica si el perfil consultado pertenece al usuario autenticado. |
| `serverError` | `undefined` | Almacena el estado HTTP y el mensaje de error. |
| `basicInfo` | `undefined` | Guarda la información básica recibida del backend. |
| `isPublic` | `undefined` | Guarda la visibilidad del perfil. |
| `watch` | `userJobs: true`, `userSavedJobs: false` | Determina qué lista se está mostrando. |
| `search` | `''` | Texto del filtro de búsqueda. |
| `sort` | `'recent'` | Criterio de ordenamiento: reciente o alfabético. |

## Carga y autenticación

El componente obtiene `username` mediante `useParams`, la sesión mediante `useSession` y el router mediante `useRouter`.

El `useEffect` realiza el siguiente flujo:

1. Si el estado de sesión es `loading`, espera y no realiza la solicitud.
2. Si el usuario no está autenticado (`unauthenticated`), redirige a `/` mediante `router.replace`.
3. Si está autenticado, llama a `usersApi.getUserInfo(String(username))`.
4. Si la respuesta es exitosa:
   - guarda `res.data.user` en `basicInfo`;
   - guarda `res.data.user.isPublic` en `isPublic`;
   - compara el username recibido con `data?.user.name` para determinar si el perfil es propio (`me`).
5. Si la respuesta no es exitosa, guarda el status y el mensaje en `serverError`.
6. Si ocurre una excepción durante la solicitud, guarda un error de conexión con status `0`.

El efecto depende de `status`, `data`, `username` y `router`.

## Presentación del perfil

Cuando la sesión todavía está cargando, el componente muestra `Cargando...`.

Si existe `serverError`, muestra `ServerErrorPage` con el mensaje correspondiente.

Cuando `basicInfo` está disponible, muestra:

- imagen del perfil; si `basicInfo.pic` está vacío, utiliza `/default-avatar.png`;
- nombre de usuario;
- botón de edición, únicamente cuando `me` es `true`;
- correo electrónico y descripción cuando el perfil es público o pertenece al usuario autenticado.

El botón de edición navega a `/user/${username}/edit`.

## Visibilidad y acceso a las secciones

Si el perfil consultado pertenece a otra persona y es privado (`!me && !isPublic`), se muestra el mensaje:

> Este perfil es privado

En caso contrario, se muestran las pestañas y el contenido correspondiente.

### Publicaciones

La pestaña **Publicaciones** está disponible para los perfiles que pueden visualizarse. Al seleccionarla, actualiza `watch` para mostrar `UserJobList`.

El componente recibe:

- `setServerError`: función para comunicar errores al componente padre.
- `username`: nombre de usuario consultado.
- `me`: indica si el perfil es propio.
- `search`: texto de búsqueda.
- `sort`: criterio de ordenamiento.

Si el perfil es propio, también se muestra el botón **Crear empleo**, que navega a `/jobs/create`.

### Guardados

La pestaña **Guardados** solo se muestra cuando `me` es `true`.

Al seleccionarla, actualiza `watch` para mostrar `UserSavedJobsList`, que recibe:

- `username`: nombre de usuario consultado.
- `search`: texto de búsqueda.
- `sort`: criterio de ordenamiento.
- `setServerError`: función para comunicar errores al componente padre.

Por lo tanto, desde este componente los empleos guardados solo se muestran al propietario del perfil.

## Filtros compartidos

El componente mantiene dos estados que se comparten con las listas:

- `search`: se actualiza al escribir en el input **Buscar...**.
- `sort`: se actualiza desde el selector **Ordenar empleos**.

Las opciones de ordenamiento son:

- `recent`: Más recientes.
- `alphabetical`: Orden alfabético.

Los valores actuales se pasan como props a `UserJobList` y `UserSavedJobsList`. Este componente padre administra los controles y distribuye sus valores; la implementación de las consultas y de la paginación pertenece a los componentes o capas correspondientes.

## Responsabilidad del componente

`UserProfilePage` coordina la vista del perfil en el frontend:

1. comprueba el estado de autenticación y obtiene el perfil solicitado;
2. identifica si el perfil es propio y obtiene su visibilidad;
3. presenta la información básica permitida;
4. controla qué secciones están disponibles;
5. administra los filtros compartidos;
6. delega la visualización de empleos creados y guardados a sus respectivos componentes.

Este documento describe únicamente el código compartido. No detalla la implementación interna de `UserJobList`, `UserSavedJobsList`, `handleResponse` ni la lógica backend del endpoint.
