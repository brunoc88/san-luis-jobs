# Frontend: flujo de registro

## `UserRegisterForm`

### Responsabilidad

`UserRegisterForm` coordina el proceso de registro desde el frontend: administra el formulario, su validación, la aceptación de términos y condiciones, el envío de los datos y la presentación del resultado.

Utiliza:

- `react-hook-form` para administrar los campos y el envío.
- `zodResolver` junto con `userRegisterSchema` para validar los datos.
- `usersApi.registerUser` para enviar la solicitud al backend.
- `createUserFormData` para construir el objeto `FormData`.
- `handleError` para normalizar errores de respuesta.
- `UserInputs` para renderizar los campos y controles.
- `GuestOnly` para restringir el acceso al formulario a usuarios sin sesión iniciada.

La documentación del schema de registro se encuentra en `docs/users/create-user/schema.md`.

## Estado del componente

| Estado | Tipo | Responsabilidad |
|---|---|---|
| `userOptions` | `UserRegisterOptions` | Controla si se muestran los campos opcionales de descripción, imagen de perfil y CV. |
| `serverError` | `{ status: number; message: string }` | Almacena el estado y el mensaje del error que se muestra en el formulario. |
| `isLoading` | `boolean` | Indica que se está procesando el registro. |
| `isRegistered` | `boolean` | Indica que la cuenta se creó correctamente y permite mostrar la confirmación. |
| `showTerms` | `boolean` | Controla la visibilidad del modal de términos y condiciones. |
| `pendingData` | `UserRegisterFormDto \| null` | Conserva los datos validados mientras el usuario decide si acepta los términos. |

`react-hook-form` administra los valores del formulario y los errores de validación mediante `useForm`.

## Configuración del formulario

Se utiliza `useForm<UserRegisterFormDto>` con `zodResolver(userRegisterSchema)`.

Los valores iniciales son cadenas vacías para `email`, `username`, `password`, `password2` y `description`. Los campos de archivos no se incluyen en `defaultValues`.

## Flujo de ejecución

1. El formulario se renderiza dentro de `GuestOnly`.
2. `UserInputs` presenta los campos y controles disponibles.
3. Al enviar el formulario, `handleSubmit` ejecuta la validación configurada mediante el schema.
4. Si la validación es satisfactoria, se ejecuta `handleOpenTerms` con los datos del formulario.
5. `handleOpenTerms` guarda los datos en `pendingData` y muestra el modal de términos y condiciones.
6. Si el usuario acepta, `handleAcceptTerms` cierra el modal y llama a `handleRegisterUser` con los datos pendientes.
7. Si el usuario rechaza, `handleRejectTerms` cierra el modal, descarta los datos pendientes y redirige a `/auth/login`.

La creación de la cuenta se inicia después de aceptar los términos.

## Envío del registro: `handleRegisterUser`

La función recibe un objeto `UserRegisterFormDto`.

1. Activa `isLoading`.
2. Construye un `FormData` mediante `createUserFormData`.
3. Envía el formulario mediante `usersApi.registerUser`.
4. Si `result.ok` es `false`, procesa el error con `handleError`, guarda el resultado en `serverError` y termina esa ejecución.
5. Si la respuesta es satisfactoria, activa `isRegistered`.
6. Si ocurre una excepción, establece el mensaje `No se pudo conectar con el servidor. Intentá nuevamente.`, con `status: 0`.
7. En `finally`, desactiva `isLoading`.

Mientras `isLoading` está activo, se muestra `Creando tu cuenta...` en lugar de `UserInputs`.

## Construcción de datos: `createUserFormData`

Esta función recibe `UserRegisterFormDto` y construye un objeto `FormData`.

Agrega siempre `email`, `username`, `password`, `password2` y `description`. Si `description` no tiene valor, agrega una cadena vacía.

Los archivos se agregan solamente cuando existe un primer elemento en sus respectivos `FileList`:

- `file`: agrega `data.file[0]`.
- `cvFile`: agrega `data.cvFile[0]`.

Devuelve el `FormData` construido. No realiza la petición HTTP.

## Petición HTTP: `usersApi.registerUser`

`registerUser` recibe un `FormData` y ejecuta una petición mediante `fetch` con método `POST`, usando la variable `url` como destino y el `FormData` como `body`.

Luego devuelve `handleResponse(res)`. La implementación de `handleResponse` no fue incluida en el código proporcionado, por lo que no se detallan aquí sus reglas internas.

## Normalización de errores: `handleError`

`handleError` recibe un código de estado HTTP (`status`) y un valor de error de tipo `unknown`.

- Si `error` es un `string`, devuelve el mismo estado y ese texto como mensaje.
- Si `error` no es un `string`, devuelve el mismo estado y el mensaje `Ocurrió un error inesperado`.

El resultado tiene esta estructura:

```ts
type HandleErrorResult = {
    status: number
    message: string
}
```

El resultado se guarda en `serverError` y se pasa a `UserInputs`.

## Términos y condiciones

El modal presenta los términos y condiciones de San Luis Jobs y ofrece dos acciones.

### Aceptar

`handleAcceptTerms` comprueba que exista `pendingData`. Si existe, cierra el modal, ejecuta `handleRegisterUser(pendingData)` y limpia `pendingData`. Si no hay datos pendientes, termina sin realizar acciones.

### No aceptar

`handleRejectTerms` cierra el modal, limpia `pendingData` y redirige a `/auth/login`.

## Resultado del registro

Cuando el backend devuelve una respuesta satisfactoria, `isRegistered` pasa a `true`. El componente deja de mostrar el formulario y presenta una pantalla de confirmación con:

- El mensaje `¡Cuenta creada!`.
- La indicación de revisar el correo para activar la cuenta.
- Un botón que redirige a `/auth/login`.

## Restricción de acceso

`GuestOnly` se utiliza para permitir el acceso al formulario únicamente a usuarios sin una sesión iniciada.

En la implementación compartida, la pantalla de confirmación se devuelve antes del bloque envuelto por `GuestOnly`; por lo tanto, esa pantalla no está envuelta por dicho componente.

## Documentación relacionada

- Schema de registro: `docs/users/create-user/backend/schema.md`.
- Componente `UserInputs`: `frontend/components.md`.
- Tipos del formulario: `frontend/types.md`.
