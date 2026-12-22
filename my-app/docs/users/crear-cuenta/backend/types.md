# Tipos de datos para el registro de usuarios

## `RegisterUserInput`

Representa los datos básicos que recibe el proceso de registro de una cuenta.

```ts
export type RegisterUserInput = {
    email: string,
    username: string,
    password: string,
    description: string | null
}
```

| Propiedad | Tipo | Descripción |
|---|---|---|
| `email` | `string` | Dirección de correo electrónico proporcionada para registrar la cuenta. |
| `username` | `string` | Nombre de usuario elegido para la cuenta. |
| `password` | `string` | Contraseña en texto plano recibida al iniciar el registro. El servicio `createAccount` la convierte en un hash antes de persistirla. |
| `description` | `string | null` | Descripción opcional del perfil. Si no se proporciona un valor, el servicio guarda `"sin descripcion"`. |

Este tipo contiene únicamente los datos básicos del formulario. No incluye los archivos adjuntos ni los datos generados durante su procesamiento.

## `CreateUserData`

Representa los datos completos que necesita el repositorio para crear y persistir un usuario.

```ts
export type CreateUserData = RegisterUserInput & {
    pic: string,
    picPublicId: string | null,
    cv: string | null,
    cvPublicId: string | null
}
```

`CreateUserData` extiende `RegisterUserInput` mediante una intersección de tipos (`&`). Por eso conserva las cuatro propiedades del tipo base y agrega los campos relacionados con la imagen de perfil y el currículum.

| Propiedad | Tipo | Descripción |
|---|---|---|
| `pic` | `string` | URL de la imagen de perfil. Si el usuario no adjunta una imagen, se utiliza `"/default-avatar.png"`. |
| `picPublicId` | `string | null` | Identificador público del recurso de imagen almacenado en Cloudinary. Es `null` cuando se utiliza la imagen predeterminada. |
| `cv` | `string | null` | URL del currículum almacenado. Es `null` si el usuario no adjunta uno. |
| `cvPublicId` | `string | null` | Identificador público del currículum almacenado en Cloudinary. Es `null` si no se carga un CV. |

## Relación con `createAccount`

El servicio `createAccount` recibe un objeto `RegisterUserInput` y dos archivos opcionales:

- `imageFile: File | null`: imagen de perfil.
- `cvFile: File | null`: currículum.

Durante el proceso:

1. Obtiene los datos básicos del registro.
2. Genera el hash de la contraseña con `bcrypt`.
3. Inicializa la imagen con `"/default-avatar.png"` y los identificadores de Cloudinary en `null`.
4. Si se recibe una imagen, la carga a Cloudinary y asigna su URL e identificador a `pic` y `picPublicId`.
5. Si se recibe un CV, lo carga a Cloudinary y asigna su URL e identificador a `cv` y `cvPublicId`.
6. Construye un objeto `CreateUserData` con los datos originales, la contraseña hasheada y los datos de los archivos.
7. Envía ese objeto a `userRepo.create(user)` para crear el usuario.

Por lo tanto, `RegisterUserInput` modela la entrada básica del registro, mientras que `CreateUserData` modela los datos preparados para la persistencia.

## Consideraciones

- La contraseña que llega en `RegisterUserInput` está en texto plano; la que se incorpora a `CreateUserData` ya está hasheada por el servicio.
- La imagen de perfil tiene una URL predeterminada, por lo que `pic` es obligatorio y no admite `null`.
- El CV es opcional: tanto `cv` como `cvPublicId` admiten `null`.
- Los identificadores públicos permiten localizar los recursos en Cloudinary, por ejemplo, para eliminarlos si ocurre un error durante el proceso de creación.
- Si falla el proceso, `createAccount` intenta eliminar de Cloudinary los archivos que ya se habían cargado antes de propagar el error.

## `CreateVerificationTokenData`

Representa los datos que necesita el repositorio para crear un registro de token de verificación de correo electrónico.

```ts
export type CreateVerificationTokenData = {
    token: string
    userId: number
    expiresAt: Date
}
```

Este tipo define la información que espera `verificationTokenRepo.create` para persistir el token de verificación.

