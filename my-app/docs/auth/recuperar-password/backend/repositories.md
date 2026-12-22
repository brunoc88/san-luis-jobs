# Repositories – Password Recovery


### `findByEmail(email)`

Busca un usuario en la base de datos mediante su dirección de email.

- Recibe el email como parámetro.
- Devuelve el usuario encontrado o `null` si no existe.

## Verification Token Repository

### `findTokenByUserId(userId)`

Busca un token de verificación asociado al ID del usuario.

- Recibe el ID del usuario.
- Devuelve el primer registro encontrado o `null` si no existe.

### `delete(token)`

Elimina de la base de datos un token de verificación mediante su valor.

- Recibe el token como parámetro.
- Elimina el registro correspondiente.

### `create(data)`

Crea un nuevo registro de token de verificación en la base de datos.

- Recibe los datos necesarios para crear el token mediante `CreateVerificationTokenData`.
- Devuelve el registro creado.

## Type – CreateVerificationTokenData

Define la estructura de datos necesaria para crear un token de verificación.

```ts
export type CreateVerificationTokenData = {
    token: string
    userId: number
    expiresAt: Date
}
```

- **token:** valor del token de verificación.
- **userId:** identificador del usuario asociado al token.
- **expiresAt:** fecha y hora de vencimiento del token.

## Relación con el servicio

Estas funciones proporcionan las operaciones de acceso a datos necesarias para el proceso de recuperación de contraseña: localizar al usuario, consultar si ya existe un token, eliminarlo y crear uno nuevo.