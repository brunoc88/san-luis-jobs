# Confirm Account

## Descripción general

El proceso **Confirm Account** permite activar una cuenta de San Luis Jobs mediante el enlace de verificación enviado al usuario después del registro.

El enlace contiene un token que el frontend obtiene desde la URL y envía al backend. El backend valida el token, comprueba el estado del usuario, activa la cuenta y elimina el token de verificación una vez completada la operación.

## Objetivo

- Verificar que el enlace de activación contenga un token válido.
- Comprobar que el token exista y no haya expirado.
- Identificar al usuario asociado al token.
- Activar la cuenta si todavía no está activa.
- Eliminar el token utilizado después de activar la cuenta.

## Arquitectura general

El proceso conecta el frontend con el endpoint de confirmación y las capas del backend:

```text
Enlace de activación
        |
        v
ConfirmAccountPage
        |
        | GET /confirm?token=...
        v
Endpoint GET
        |
        +--> Identificación de IP y rate limit
        |
        +--> requireToken()
        |       |
        |       +--> Comprueba existencia y vencimiento del token
        |       +--> Recupera la información asociada
        |
        v
userService.confirmAccount(userId, token)
        |
        +--> Busca al usuario
        +--> Comprueba si ya está activo
        +--> Activa la cuenta
        +--> Elimina el token de verificación
        |
        v
Respuesta HTTP
        |
        v
Frontend muestra éxito o error
```

## Flujo de confirmación

1. El usuario accede al enlace de activación recibido después del registro.
2. `ConfirmAccountPage` obtiene el parámetro `token` de la URL.
3. Si el parámetro no está presente, el frontend muestra el mensaje correspondiente y no realiza la solicitud.
4. Si existe, el frontend realiza una petición `GET` al endpoint de confirmación, enviando el token como parámetro de búsqueda.
5. El endpoint identifica la IP del cliente. Si no puede identificarla, responde con HTTP `400`.
6. Se aplica un límite de **10 solicitudes por IP cada 15 minutos**. Si se supera, el endpoint responde con HTTP `429`.
7. El endpoint obtiene el token de la URL y ejecuta `requireToken`.
8. `requireToken` comprueba que el token exista, que no haya expirado y que corresponda a un registro válido. Luego proporciona la información necesaria para continuar con la confirmación.
9. El endpoint llama a `userService.confirmAccount`, enviándole el identificador del usuario y el token.
10. El servicio busca al usuario mediante `userRepo.findById`.
11. Si el usuario no existe, se lanza `NotFoundError`.
12. Si el usuario ya está activo, se lanza `BadRequestError` con el mensaje `cuenta ya activa`.
13. Si el usuario existe y todavía no está activo, el servicio ejecuta `userRepo.active(user.id)`.
14. Después de activar la cuenta, elimina el token utilizado mediante `verificationTokenRepo.delete(token)`.
15. Si la operación finaliza correctamente, el endpoint responde con HTTP `200` y `{ ok: true }`.
16. El frontend muestra el mensaje de activación correcta o, si la operación falla, presenta el mensaje de error correspondiente. En ambos casos permite navegar al login.

## Controles y respuestas

| Situación | Comportamiento |
|---|---|
| No se puede identificar la IP del cliente | HTTP `400` — `Unable to identify client`. |
| Se supera el límite de solicitudes | HTTP `429` — mensaje de demasiados intentos. |
| No se proporciona el token en la URL | El frontend muestra que falta el token de activación. |
| El token no existe o expiró | `requireToken` rechaza la operación y el error se procesa mediante `errorHandler`. |
| El usuario asociado no existe | El servicio lanza `NotFoundError`. |
| La cuenta ya está activa | El servicio lanza `BadRequestError` con el mensaje `cuenta ya activa`. |
| La confirmación finaliza correctamente | HTTP `200` con `{ ok: true }`. |

Los errores del endpoint se procesan mediante `errorHandler`. Los estados HTTP concretos de los errores de token y de negocio dependen de la implementación de ese manejador y de las clases de error.

## Resultado esperado

Cuando la confirmación termina correctamente:

- La cuenta del usuario queda marcada como activa.
- El token utilizado se elimina del registro de tokens de verificación.
- El frontend informa que la cuenta fue activada correctamente.
- El usuario puede dirigirse a la pantalla de inicio de sesión.

## Documentación relacionada

Este README ofrece una visión general del proceso. Los detalles de implementación se encuentran en la documentación específica del frontend y del backend de `confirm-account`.
