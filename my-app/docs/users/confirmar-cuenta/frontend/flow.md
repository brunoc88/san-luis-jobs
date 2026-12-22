# Frontend — Confirmación de cuenta

Este documento describe la página `ConfirmAccountPage` y la llamada a la API que utiliza para confirmar una cuenta mediante el token recibido en la URL.

## 1. `ConfirmAccountPage`

La página se encarga de leer el token de activación desde los parámetros de búsqueda de la URL, enviarlo al backend y mostrar el resultado de la operación.

### Obtención del token

```tsx
const searchParams = useSearchParams()
const token = searchParams.get("token")
const router = useRouter()
```

- `useSearchParams()` permite acceder a los parámetros de búsqueda de la URL.
- `searchParams.get("token")` obtiene el valor del parámetro `token`. Si no está presente, devuelve `null`.
- `useRouter()` se utiliza para navegar al login cuando el usuario presiona el botón correspondiente.

### Estados locales

La página utiliza tres estados:

- `error`: almacena el estado HTTP y el mensaje de error cuando la confirmación no puede completarse.
- `message`: almacena el estado HTTP y el mensaje que se muestra cuando la cuenta se activa correctamente.
- `loading`: indica si la página todavía está verificando la cuenta. Comienza en `true`.

### Solicitud de confirmación

La verificación se ejecuta dentro de un `useEffect`, que depende de `token`.

La función interna `getTokenConfirm` realiza el siguiente flujo:

1. Comprueba si existe el token.
2. Si no existe, establece un error con estado `400` y el mensaje `Falta el token de activación.`.
3. Si existe, llama a `usersApi.ConfirmAccount(token)`.
4. Si la respuesta no es correcta (`!res.ok`), guarda el estado HTTP y el mensaje de error recibido.
5. Si la respuesta es correcta, guarda el estado HTTP y el mensaje `¡Cuenta activada correctamente! Ya podés iniciar sesión.`.
6. Si ocurre una excepción durante la solicitud, establece un error con estado `0` y un mensaje indicando que no se pudo conectar con el servidor.
7. En el bloque `finally`, establece `loading` en `false`, tanto si la operación termina correctamente como si ocurre un error.

### Renderizado según el estado

Mientras `loading` es `true`, se muestra una pantalla de espera con el título **Verificando tu cuenta** y un mensaje que indica que se está comprobando el enlace de activación.

Cuando termina la verificación, la página determina el resultado mediante:

```tsx
const success = !error
```

- Si no existe un error, muestra el icono de éxito, el título **¡Cuenta activada!** y el mensaje guardado en `message`.
- Si existe un error, muestra el icono de error, el título **No pudimos activar tu cuenta** y el mensaje almacenado en `error`.

En ambos casos se muestra el botón **Ir al login**, que navega a `/auth/login` mediante `router.push()`.

La estructura visual utiliza las clases definidas en `confirm.module.css`. La sección incluye `aria-live="polite"` para comunicar sus actualizaciones a tecnologías de asistencia; el icono de resultado utiliza `aria-hidden="true"`.

## 2. `usersApi.ConfirmAccount`

```ts
ConfirmAccount: async (token: string | null) => {
    const res = await fetch(`${url}/confirm?token=${token}`, {
        method: "GET"
    })

    return await handleResponse(res)
},
```

Este método realiza la petición al endpoint de confirmación de cuenta.

- **Parámetro:** `token`, de tipo `string | null`.
- **Método HTTP:** `GET`.
- **Ruta:** `${url}/confirm?token=${token}`.
- **Procesamiento de la respuesta:** delega en `handleResponse(res)` y devuelve su resultado.

La función recibe el token y lo incorpora como parámetro de búsqueda (`token`) en la URL. La respuesta de `fetch` se procesa mediante `handleResponse`.

## 3. Resumen del flujo frontend

1. El usuario llega a la página de confirmación mediante un enlace que contiene el parámetro `token`.
2. `ConfirmAccountPage` obtiene el token de la URL.
3. Si el token no está presente, muestra el error correspondiente.
4. Si está presente, llama a `usersApi.ConfirmAccount`.
5. La respuesta determina si se muestra el mensaje de activación exitosa o el mensaje de error.
6. El usuario puede presionar **Ir al login** para navegar a `/auth/login`.

Este documento cubre el comportamiento del frontend y la llamada a la API mostrados en el código compartido. No describe la lógica interna del endpoint del backend ni la implementación de `handleResponse`.
