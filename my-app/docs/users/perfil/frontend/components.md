# Listas de empleos del perfil: creados y guardados

## Descripción general

Esta parte del frontend contiene dos componentes que muestran las listas de empleos asociadas al perfil de un usuario:

- `UserJobList`: muestra los empleos creados por el usuario.
- `UserSavedJobsList`: muestra los empleos que el usuario guardó.

Ambos componentes permiten paginar los resultados, buscar por texto y ordenar por fecha o alfabéticamente. Cada uno administra su propia página actual y consulta los datos al backend mediante `usersApi`.

---

# 1. UserJobList

## Responsabilidad

`UserJobList` obtiene y muestra los empleos creados por el usuario cuyo perfil se está consultando.

Recibe los filtros y la información del perfil desde `UserProfilePage`, consulta los resultados y permite navegar entre páginas.

## Types

### `Job`

```ts
type Job = {
    date: Date
    state?: $Enums.JobState
    id: number
    title: string
}
```

Representa un empleo mostrado en la lista:

- `id`: identificador del empleo.
- `title`: título del empleo.
- `date`: fecha asociada al empleo.
- `state`: estado del empleo, opcional.

### `UserJobsListProp`

```ts
type UserJobsListProp = {
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
    username: string | null | undefined
    me: boolean
    search: string
    sort: 'recent' | 'alphabetical'
}
```

Props recibidas por el componente:

- `setServerError`: permite comunicar al componente padre un error de servidor.
- `username`: nombre de usuario del perfil consultado.
- `me`: indica si el perfil pertenece al usuario autenticado.
- `search`: texto de búsqueda.
- `sort`: criterio de ordenamiento.

## Estados internos

| Estado | Valor inicial | Propósito |
|---|---|---|
| `userJobs` | `[]` | Guarda los empleos recibidos del backend. |
| `page` | `1` | Número de página actual. |
| `hasNextPage` | `false` | Indica si existe una página siguiente. |
| `empty` | `false` | Indica si la consulta devolvió una lista vacía. |

El componente también define un objeto `jobState` para traducir los estados:

- `active` → Activa.
- `paused` → Pausada.
- `finished` → Finalizada.

## Carga de empleos

Un `useEffect` ejecuta la función `loadUserJobs` cuando cambia alguno de estos valores: `username`, `page`, `search`, `sort` o `setServerError`.

Flujo:

1. Comprueba que exista `username`. Si no existe, no realiza la solicitud.
2. Llama a `usersApi.getUserJobs`, enviando el nombre de usuario y los parámetros `page`, `search` y `sort`.
3. Si la respuesta es exitosa:
   - guarda los empleos en `userJobs`;
   - actualiza `hasNextPage`;
   - establece `empty` según si la lista recibida tiene cero elementos.
4. Si la respuesta no es exitosa, comunica el status y el mensaje al componente padre mediante `setServerError`.
5. Si ocurre una excepción, comunica un error de conexión con status `0`.

## Reinicio de página al cambiar filtros

Un segundo `useEffect` observa `search` y `sort`. Cuando alguno cambia, establece `page` nuevamente en `1`.

Esto evita continuar en una página posterior al modificar los criterios de búsqueda u ordenamiento.

## Presentación

- Si `empty` es `true`, muestra **No hay empleos**.
- En caso contrario, recorre `userJobs` y muestra cada empleo.
- El título de cada empleo enlaza a `/jobs/${job.id}`.
- El estado se muestra únicamente cuando `me` es `true` y el empleo tiene `state`.

La lista incluye controles de paginación:

- **Anterior** resta una página y está deshabilitado cuando `page === 1`.
- **Siguiente** suma una página y está deshabilitado cuando `hasNextPage` es `false`.
- También muestra el número de página actual.

---

# 2. `usersApi.getUserJobs`

## Código

```ts
getUserJobs: async (username: string, params: JobQueryParams) => {
    const query = new URLSearchParams({
        page: String(params.page),
        search: params.search ?? '',
        sort: params.sort ?? 'recent'
    })

    const res = await fetch(
        `${url}/username/${username}/jobs?${query}`,
        {
            method: 'GET',
            credentials: 'include'
        }
    )

    return handleResponse(res)
},
```

## Funcionamiento

Realiza una petición HTTP `GET` para obtener los empleos creados por el usuario.

- **Parámetros:** `username` y `params`, de tipo `JobQueryParams`.
- **Endpoint:** `${url}/username/${username}/jobs`.
- **Query params:**
  - `page`: convierte el número de página a string.
  - `search`: envía el texto de búsqueda o una cadena vacía si no está definido.
  - `sort`: envía el criterio de ordenamiento o `recent` si no está definido.
- **Credenciales:** utiliza `credentials: 'include'`.
- **Respuesta:** procesa el resultado mediante `handleResponse(res)`.

`URLSearchParams` construye la cadena de parámetros que se agrega a la URL.

---

# 3. UserSavedJobsList

## Responsabilidad

`UserSavedJobsList` obtiene y muestra los empleos guardados por el usuario. Además de consultar y paginar los resultados, permite quitar un empleo de la lista de guardados.

## Types

### `SavedJob`

```ts
type SavedJob = {
    id: number
    title: string
    state: $Enums.JobState
    date: Date
}
```

Representa un empleo guardado:

- `id`: identificador del empleo.
- `title`: título del empleo.
- `state`: estado del empleo.
- `date`: fecha asociada al empleo.

### `UserSavedJobsListProps`

```ts
type UserSavedJobsListProps = {
    username: string
    search: string
    sort: 'recent' | 'alphabetical'
    setServerError: Dispatch<SetStateAction<{ status: number, message: string } | undefined>>
}
```

Props recibidas:

- `username`: nombre de usuario del perfil consultado.
- `search`: texto de búsqueda.
- `sort`: criterio de ordenamiento.
- `setServerError`: permite comunicar errores al componente padre.

## Estados internos

| Estado | Valor inicial | Propósito |
|---|---|---|
| `savedJobs` | `[]` | Guarda los empleos recibidos del backend. |
| `page` | `1` | Número de página actual. |
| `hasNextPage` | `false` | Indica si existe una página siguiente. |
| `empty` | `false` | Indica si la lista está vacía. |
| `wait` | `false` | Indica que se está ejecutando la operación de quitar un empleo de guardados. |

También define `jobState` para traducir los estados `active`, `paused` y `finished` a sus etiquetas en español: Activa, Pausada y Finalizada.

## Carga de empleos guardados

El primer `useEffect` ejecuta `loadUserSavedJobs` cuando cambia `username`, `page`, `search` o `sort`.

Flujo:

1. Llama a `usersApi.getUserSavedJobs`, enviando `username` y los parámetros `page`, `search` y `sort`.
2. Si la respuesta es exitosa:
   - guarda los empleos en `savedJobs`;
   - actualiza `hasNextPage`;
   - establece `empty` según si la lista recibida tiene cero elementos.
3. Si la respuesta no es exitosa, comunica el status y el mensaje al componente padre.
4. Si ocurre una excepción, comunica un error de conexión con status `0`.

## Reinicio de página al cambiar filtros

Un segundo `useEffect` observa `search` y `sort`. Cuando alguno cambia, restablece `page` a `1`.

## Quitar un empleo de guardados

La función `handleUnsaveJob(id)` permite quitar un empleo de la lista:

1. Activa `wait`.
2. Llama a `jobsApi.unSaveJob(id)`.
3. Si la respuesta es exitosa:
   - actualiza `savedJobs` mediante `setSavedJobs`;
   - filtra de la lista el empleo cuyo `id` coincide con el recibido;
   - actualiza `empty` según la cantidad de elementos restantes.
4. Si la respuesta no es exitosa, comunica el status y el mensaje al componente padre.
5. Si ocurre una excepción, comunica un error de conexión con status `0`.
6. En el bloque `finally`, desactiva `wait`.

La actualización local de `savedJobs` evita tener que volver a cargar la lista para reflejar la eliminación del elemento.

**Nota:** en el código compartido, `wait` se actualiza durante la operación, pero no se utiliza para deshabilitar el botón ni para mostrar un indicador en la interfaz.

## Presentación

- Si `empty` es `true`, muestra **No hay empleos guardados**.
- En caso contrario, recorre `savedJobs` y muestra cada empleo.
- El título enlaza a `/jobs/${job.id}`.
- Muestra el estado del empleo mediante la etiqueta correspondiente.
- Incluye un botón para quitar el empleo de guardados, con `aria-label` y `title` iguales a **Quitar de guardados**. Al presionarlo, ejecuta `handleUnsaveJob(job.id)`.

La paginación funciona igual que en `UserJobList`:

- **Anterior** resta una página y se deshabilita en la primera.
- **Siguiente** suma una página y se deshabilita cuando no hay una página siguiente.
- Se muestra el número de página actual.

---

# 4. `usersApi.getUserSavedJobs`

## Código

```ts
getUserSavedJobs: async (username: string, params: JobQueryParams) => {
    const query = new URLSearchParams({
        page: String(params.page),
        search: params.search ?? '',
        sort: params.sort ?? 'recent'
    })

    const res = await fetch(
        `${url}/username/${username}/saved-jobs?${query}`,
        {
            method: 'GET',
            credentials: 'include'
        }
    )

    return handleResponse(res)
},
```

## Funcionamiento

Realiza una petición HTTP `GET` para obtener los empleos guardados por el usuario.

- **Parámetros:** `username` y `params`, de tipo `JobQueryParams`.
- **Endpoint:** `${url}/username/${username}/saved-jobs`.
- **Query params:**
  - `page`: convierte el número de página a string.
  - `search`: envía el texto de búsqueda o una cadena vacía si no está definido.
  - `sort`: envía el criterio de ordenamiento o `recent` si no está definido.
- **Credenciales:** utiliza `credentials: 'include'`.
- **Respuesta:** procesa el resultado mediante `handleResponse(res)`.

---

# 5. Flujo general

1. `UserProfilePage` administra los filtros `search` y `sort` y determina qué lista mostrar.
2. Si se muestran las publicaciones, renderiza `UserJobList`.
3. `UserJobList` solicita los empleos mediante `usersApi.getUserJobs`.
4. Si se muestran los guardados, renderiza `UserSavedJobsList`.
5. `UserSavedJobsList` solicita los empleos mediante `usersApi.getUserSavedJobs`.
6. Ambos componentes administran su propia paginación y reinician la página al cambiar los filtros.
7. Los errores de las solicitudes se comunican al componente padre mediante `setServerError`.
8. Desde la lista de guardados, el usuario puede quitar un empleo mediante `jobsApi.unSaveJob`.

## Responsabilidades separadas

| Elemento | Responsabilidad |
|---|---|
| `UserProfilePage` | Administra los filtros compartidos y decide qué lista mostrar. |
| `UserJobList` | Consulta, muestra y pagina los empleos creados. |
| `UserSavedJobsList` | Consulta, muestra y pagina los empleos guardados; también permite quitarlos de guardados. |
| `usersApi.getUserJobs` | Realiza la solicitud para obtener empleos creados. |
| `usersApi.getUserSavedJobs` | Realiza la solicitud para obtener empleos guardados. |
| `jobsApi.unSaveJob` | Ejecuta la solicitud para quitar un empleo de guardados. |

## Alcance de esta documentación

Este documento describe los componentes y las funciones API según el código compartido. No detalla la implementación interna de los endpoints, la paginación del backend, `handleResponse`, `JobQueryParams` ni `jobsApi.unSaveJob`.
