# Query Parameters en JavaScript y Next.js

## 1. ¿Qué son los query parameters?

Los **query parameters** (parámetros de consulta) son valores que se agregan al final de una URL, después del signo `?`.

Ejemplo:

```text
/api/users/suspended?page=2&search=bruno
```

- `page=2`: indica la página solicitada.
- `search=bruno`: contiene el término de búsqueda.
- `?`: inicia la sección de parámetros de consulta.
- `&`: separa un parámetro del siguiente.

## 2. Construir parámetros: `URLSearchParams`

En el frontend podemos utilizar `URLSearchParams` para construir los parámetros que enviaremos al backend.

```ts
const params = new URLSearchParams()

params.set('page', String(page ?? 1))

if (search?.trim()) {
    params.set('search', search.trim())
}

const res = await fetch(`${url}/suspended?${params.toString()}`, {
    method: 'GET',
    credentials: 'include'
})
```

- `new URLSearchParams()` crea un objeto para administrar parámetros.
- `set()` agrega un parámetro o reemplaza su valor.
- `toString()` convierte los parámetros en una cadena apta para la URL.

Por ejemplo, con `page = 2` y `search = 'bruno'`, genera:

```text
page=2&search=bruno
```

Si `search` está vacío, no se agrega ese parámetro.

## 3. Leer parámetros en Next.js: `req.nextUrl.searchParams`

En un Route Handler que recibe un `NextRequest`, podemos acceder directamente a los parámetros mediante `req.nextUrl.searchParams`.

```ts
export const GET = async (req: NextRequest) => {
    const searchParams = req.nextUrl.searchParams

    const page = searchParams.get('page')
    const search = searchParams.get('search')

    // Continuar con la validación y la lógica del endpoint...
}
```

`req.nextUrl` es la URL de la petición expuesta por Next.js. Su propiedad `searchParams` permite leer los parámetros.

Métodos útiles:

- `get('page')`: devuelve el valor o `null` si no existe.
- `has('search')`: indica si el parámetro está presente.
- `getAll('tag')`: devuelve todos los valores asociados a ese nombre.

**Importante:** los valores obtenidos con `get()` son strings o `null`. Por ejemplo, `page` se recibe como `"2"`, no como el número `2`. Hay que validarlo y convertirlo mediante el esquema correspondiente.

## 4. Leer parámetros con la API nativa `URL`

También podemos crear un objeto `URL` a partir de la URL de la petición:

```ts
export const GET = async (req: NextRequest) => {
    const url = new URL(req.url)
    const searchParams = url.searchParams

    const page = searchParams.get('page')
    const search = searchParams.get('search')

    // Continuar con la validación y la lógica del endpoint...
}
```

- `req.url` proporciona la URL de la petición como string.
- `new URL(req.url)` crea un objeto `URL`.
- `url.searchParams` permite leer los parámetros de consulta.

Esta alternativa también funciona en otros entornos JavaScript que proporcionen una URL.

## 5. Leer parámetros en un Client Component: `useSearchParams()`

Next.js también proporciona el Hook `useSearchParams()`, que permite leer los parámetros de consulta de la URL desde un Client Component.

Para utilizarlo necesitamos importar el Hook desde `next/navigation`.

```tsx
import { useSearchParams } from "next/navigation"

const searchParams = useSearchParams()

const page = searchParams.get('page')
const search = searchParams.get('search')
```

Si tenemos esta URL:

```text
/suspended-accounts?page=2&search=bruno
```

Obtenemos:

- `page`: `"2"`.
- `search`: `"bruno"`.

Al igual que con los otros métodos, `get()` devuelve un string o `null`.

**Importante:** `useSearchParams()` es un Hook de Next.js. No se utiliza en Route Handlers ni en Server Components.

## 6. Combinar `useSearchParams()` con `useRouter()`

Podemos combinar ambos Hooks para leer y modificar los parámetros de la URL desde un Client Component.

```tsx
import { useRouter, useSearchParams } from "next/navigation"

const router = useRouter()
const searchParams = useSearchParams()

const params = new URLSearchParams(searchParams.toString())

params.set('page', '2')

router.replace(`?${params.toString()}`)
```

En este ejemplo:

1. `useSearchParams()` obtiene los parámetros actuales de la URL.
2. `searchParams.toString()` convierte los parámetros actuales en una cadena.
3. `new URLSearchParams()` crea una copia modificable.
4. `set()` modifica el parámetro `page`.
5. `router.replace()` actualiza la URL sin realizar una recarga completa de la página.

También podemos utilizar `router.push()` cuando queremos agregar una nueva entrada al historial de navegación, permitiendo que el usuario vuelva a la URL anterior con el botón Atrás.

### Diferencia entre `replace()` y `push()`

| Método | Comportamiento |
|---|---|
| `router.push()` | Navega a una nueva URL y agrega una entrada al historial. |
| `router.replace()` | Actualiza la URL reemplazando la entrada actual del historial. |

## 7. Diferencias entre los métodos

| Expresión | Contexto | Propósito |
|---|---|---|
| `new URLSearchParams()` | JavaScript / Frontend | Crear y construir parámetros de consulta. |
| `req.nextUrl.searchParams` | Backend / Next.js | Leer parámetros desde el `NextRequest` de Next.js. |
| `new URL(req.url).searchParams` | Backend / Web API | Crear un objeto `URL` desde la petición y leer sus parámetros. |
| `useSearchParams()` | Frontend / Client Component | Leer parámetros de la URL mediante un Hook de Next.js. |
| `useRouter()` | Frontend / Client Component | Navegar y actualizar la URL mediante la API de navegación de Next.js. |

Las dos formas de lectura en el backend permiten acceder a los mismos parámetros. La diferencia es cómo se obtiene el objeto `URLSearchParams`.

Por otro lado, `useSearchParams()` y `useRouter()` cumplen funciones diferentes: uno permite leer los parámetros actuales y el otro permite navegar o modificar la URL.

## 8. Flujo completo: frontend y backend

Supongamos que queremos solicitar la segunda página de cuentas suspendidas y filtrar por `bruno`.

### Frontend: construir y enviar

```ts
const params = new URLSearchParams()

params.set('page', '2')
params.set('search', 'bruno')

const res = await fetch(
    `${url}/suspended?${params.toString()}`,
    {
        method: 'GET',
        credentials: 'include'
    }
)
```

La petición envía:

```text
/api/users/suspended?page=2&search=bruno
```

### Backend: recibir y leer

```ts
const searchParams = req.nextUrl.searchParams

const validation = UserAccountSearchSchema.safeParse({
    page: searchParams.get('page') ?? undefined,
    search: searchParams.get('search') ?? undefined
})
```

El backend extrae los valores y los valida antes de utilizarlos.

### Recorrido

```text
Frontend
   |
   | new URLSearchParams()
   | Construye page=2&search=bruno
   |
   v
HTTP Request
/api/users/suspended?page=2&search=bruno
   |
   v
Backend (Next.js)
   |
   | req.nextUrl.searchParams
   | Lee page y search
   |
   v
Validación y lógica del endpoint
```

## 9. ¿Cuál utilizar en San Luis Jobs?

Para mantener el código simple y coherente:

- **Frontend, al construir peticiones:** `new URLSearchParams()` cuando necesitemos construir parámetros para una petición.
- **Frontend, al leer la URL:** `useSearchParams()` cuando necesitemos consultar los parámetros actuales desde un Client Component.
- **Frontend, al actualizar la URL:** `useRouter()` para navegar o modificar los parámetros.
- **Backend en Route Handlers de Next.js:** `req.nextUrl.searchParams` cuando recibamos un `NextRequest`.

No hace falta crear otro objeto `URL` en el backend si ya tenemos disponible `req.nextUrl`.

## Idea clave

**En el frontend podemos construir parámetros para enviar peticiones, leer los parámetros de la URL y modificarlos mediante los Hooks de Next.js. En el backend los recibimos, los leemos y los validamos.**

`URLSearchParams` permite trabajar con los parámetros. `URL` representa la URL completa, y Next.js expone la URL de la petición mediante `req.nextUrl`. Por su parte, `useSearchParams()` y `useRouter()` permiten trabajar con la URL desde los Client Components.