# Frontend – Forgot Password

## ForgotPasswordPage

Componente encargado de mostrar el formulario para solicitar la recuperación de contraseña mediante el email asociado a una cuenta.

### Validación

Utiliza `passwordRecoverySchema` mediante `zodResolver` y `react-hook-form` para validar los datos ingresados.

La documentación del schema se encuentra en:

`docs/auth/recuperar-password/backend/schema.md`

### Estados

- **serverError:** almacena los errores devueltos por el servidor o los errores de conexión.
- **message:** almacena el mensaje de confirmación cuando la solicitud se procesa correctamente.
- **loading:** controla el estado de envío del formulario y deshabilita los controles mientras se procesa la solicitud.

### handlePasswordRequest(data)

Gestiona el envío del formulario:

1. Activa el estado de carga.
2. Llama a `authApi.forgotPassword(data)`.
3. Si la respuesta no es exitosa, muestra el error devuelto por el servidor durante 10 segundos.
4. Si la solicitud es exitosa, muestra un mensaje indicando que, si el email corresponde a una cuenta registrada, recibirá instrucciones para recuperar la contraseña.
5. Si ocurre un error de conexión, muestra un mensaje genérico.
6. Finalmente, desactiva el estado de carga y limpia el formulario mediante `reset()`.

### Presentación

- Muestra información explicativa sobre la recuperación de contraseña.
- Permite ingresar el email.
- Muestra los errores de validación del campo.
- Presenta mensajes de error del servidor o confirmación de la solicitud.
- Incluye un botón para enviar la solicitud y un enlace para volver al login.

### Control de acceso – GuestOnly

`ForgotPasswordPage` está envuelto en el componente `GuestOnly`.

Este componente comprueba que solamente los usuarios sin una sesión iniciada puedan acceder a la página.

## API – authApi.forgotPassword(data)

Función encargada de realizar la solicitud al backend.

- Método HTTP: `POST`.
- Endpoint: `/forgot-password`.
- Envía el email recibido mediante `JSON.stringify(data)`.
- Procesa la respuesta utilizando `handleResponse(res)`.

### Flujo general

1. El usuario accede a la página de recuperación de contraseña.
2. `GuestOnly` comprueba que no tenga una sesión iniciada.
3. El usuario ingresa su email.
4. El formulario valida los datos mediante `passwordRecoverySchema`.
5. Se ejecuta `authApi.forgotPassword()`.
6. Se muestra el resultado de la solicitud al usuario.