# Password Recovery Schema

## Descripción

`passwordRecoverySchema` define las reglas de validación para los datos enviados al proceso de recuperación de contraseña.

## Campo validado

- **email:** debe ser una cadena de texto, no puede estar vacío y debe tener un formato de correo electrónico válido.

## Mensajes de validación

- Si no se ingresa un email: `debe ingresar un email`.
- Si el formato del email no es válido: `email invalido`.

## Objetivo

Validar que la solicitud de recuperación de contraseña incluya un email con contenido y formato válidos antes de continuar con el procesamiento de los datos.
