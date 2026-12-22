# Password Recovery

## Descripción

Esta carpeta contiene la documentación del proceso de recuperación de contraseña de **San Luis Jobs**. Abarca el flujo desde que un usuario solicita recuperar su contraseña mediante su email hasta que el backend procesa la solicitud y envía el correo correspondiente.

## Estructura

### Backend

Documenta las responsabilidades de las distintas capas involucradas:

- **Controller:** recibe la solicitud HTTP, comprueba que el usuario no tenga una sesión iniciada, valida los datos, aplica límites de solicitudes y coordina el envío de correos.
- **Service:** busca la cuenta asociada al email, comprueba su estado y gestiona la generación y almacenamiento del token de recuperación.
- **Repositories:** proporcionan las operaciones necesarias para consultar usuarios y crear, buscar o eliminar tokens de verificación.
- **Schema:** define las reglas de validación del email recibido.
- **Types:** documenta las estructuras de datos utilizadas para crear los tokens de verificación.

### Frontend

Documenta los componentes y funciones que permiten al usuario solicitar la recuperación de contraseña:

- **Flow:** describe el recorrido desde el acceso a la página hasta el envío de la solicitud.
- **Components:** incluye `ForgotPasswordPage`, encargado de mostrar el formulario, validar los datos, gestionar los estados de carga y presentar los mensajes de respuesta.
- **API:** contiene la función `authApi.forgotPassword`, encargada de enviar la solicitud al backend.
- **GuestOnly:** componente que restringe el acceso a usuarios que no tengan una sesión iniciada.

## Consideraciones del proceso

- Se aplican límites de solicitudes tanto por dirección IP como por email.
- Las cuentas suspendidas e inactivas reciben un tratamiento diferenciado.
- Si existe un token anterior, se elimina antes de generar uno nuevo.
- El token original se utiliza para enviar el correo, mientras que su hash se almacena en la base de datos.
- La respuesta no revela si el email ingresado corresponde a una cuenta registrada.

## Objetivo

Centralizar la documentación del proceso de solicitud de recuperación de contraseña, facilitando la comprensión de cómo interactúan el frontend y el backend para gestionar esta operación.