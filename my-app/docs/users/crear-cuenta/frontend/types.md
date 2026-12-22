# Frontend: tipos del registro

Este documento describe los tipos TypeScript utilizados por el formulario de registro del frontend.

## `UserRegisterFormDto`

Representa los datos que administra el formulario de registro.

```ts
export type UserRegisterFormDto = {
    email: string,
    username: string,
    password: string,
    description?: string,
    password2: string
    file?: FileList
    cvFile?: FileList
}
```

| Propiedad | Tipo | Descripción |
|---|---|---|
| `email` | `string` | Dirección de correo electrónico ingresada por el usuario. |
| `username` | `string` | Nombre de usuario ingresado. |
| `password` | `string` | Contraseña ingresada. |
| `description` | `string` (opcional) | Descripción del perfil. |
| `password2` | `string` | Campo de confirmación de contraseña. |
| `file` | `FileList` (opcional) | Archivos seleccionados para la imagen de perfil. |
| `cvFile` | `FileList` (opcional) | Archivos seleccionados para el CV. |

Los campos `file` y `cvFile` son `FileList` porque corresponden a los valores obtenidos de inputs de tipo `file` registrados mediante `react-hook-form`.

Al construir la petición, `createUserFormData` agrega el primer archivo de cada lista, si existe.

## `UserRegisterOptions`

Representa las opciones adicionales que el usuario puede habilitar durante el registro.

```ts
export type UserRegisterOptions = {
    pic: boolean
    cv: boolean
    description: boolean
}
```

| Propiedad | Tipo | Descripción |
|---|---|---|
| `pic` | `boolean` | Determina si se muestra el selector de imagen de perfil. |
| `cv` | `boolean` | Determina si se muestra el selector de CV. |
| `description` | `boolean` | Determina si se muestra el campo de descripción. |

En `UserRegisterForm`, las tres propiedades comienzan en `false`.

`UserInputs` recibe este estado y `setUserOptions` para mostrar u ocultar los controles correspondientes.

## Relación con el schema

La validación del formulario se configura en `UserRegisterForm` mediante `zodResolver(userRegisterSchema)`.

La documentación del schema de registro se encuentra en:

`docs/users/create-user/backend/schema.md`

Este documento describe los tipos TypeScript utilizados por el frontend; no reemplaza la documentación de las reglas de validación del schema.
