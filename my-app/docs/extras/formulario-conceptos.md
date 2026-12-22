# Conceptos del formulario de registro

Este documento explica tres piezas que participan en el formulario de registro de San Luis Jobs: `FormData`, `zodResolver` y el tipo genérico utilizado en `useForm`.

## 1. ¿Por qué construimos un `FormData` antes de enviarlo?

El formulario permite enviar tanto datos de texto como archivos, como la imagen de perfil y el CV.

Un objeto JavaScript común no es el formato adecuado para enviar archivos directamente como JSON. Por eso construimos un objeto `FormData`:

```ts
const createUserFormData = (data: UserRegisterFormDto) => {
    const formData = new FormData()

    formData.append("email", data.email)
    formData.append("username", data.username)
    formData.append("password", data.password)
    formData.append("password2", data.password2)
    formData.append("description", data.description ?? "")

    if (data.file?.[0]) {
        formData.append("file", data.file[0])
    }

    if (data.cvFile?.[0]) {
        formData.append("cvFile", data.cvFile[0])
    }

    return formData
}
```

`FormData` permite enviar campos de texto y archivos en una misma petición mediante `multipart/form-data`.

Por eso la petición utiliza:

```ts
fetch(url, {
    method: "POST",
    body: formData
})
```

**Importante:** cuando enviamos `FormData`, no debemos establecer manualmente el header `Content-Type`. El navegador lo configura automáticamente e incluye el `boundary` necesario.

## 2. ¿ZodResolver controla las validaciones?

Sí, con una distinción importante: el schema de Zod define las reglas y `zodResolver` conecta esas reglas con React Hook Form.

En nuestro formulario:

```ts
useForm<UserRegisterFormDto>({
    resolver: zodResolver(userRegisterSchema)
})
```

- `userRegisterSchema`: define las reglas de validación utilizando Zod.
- `zodResolver`: integra esas reglas con React Hook Form.

Cuando ejecutamos:

```ts
handleSubmit(handleOpenTerms)
```

React Hook Form solicita la validación al resolver.

El flujo es:

1. El usuario completa el formulario.
2. React Hook Form recibe el intento de envío mediante `handleSubmit`.
3. `zodResolver` ejecuta la validación del schema.
4. Si los datos son inválidos, React Hook Form recibe los errores y no ejecuta el callback de éxito.
5. Si los datos son válidos, se ejecuta `handleOpenTerms`.

En nuestro caso, `handleOpenTerms` guarda los datos pendientes y abre el modal de términos y condiciones.

**Importante:** la validación del frontend no reemplaza la validación del backend. El servidor también debe validar los datos que recibe.

## 3. ¿Qué hace `UserRegisterFormDto` dentro de `useForm<>`?

Esta expresión:

```ts
useForm<UserRegisterFormDto>()
```

utiliza un genérico de TypeScript para indicarle a React Hook Form cuál es la estructura de los datos del formulario.

Nuestro tipo es:

```ts
export type UserRegisterFormDto = {
    email: string
    username: string
    password: string
    password2: string
    description?: string
    file?: FileList
    cvFile?: FileList
}
```

Esto permite que TypeScript conozca los campos y sus tipos.

Por ejemplo:

```tsx
<input {...register("email")} />
```

TypeScript reconoce `email` como un campo válido.

En cambio:

```tsx
<input {...register("telephone")} />
```

provocaría un error de TypeScript porque `telephone` no existe en `UserRegisterFormDto`.

**Pero atención:** el genérico no valida los datos durante la ejecución ni obliga al usuario a completar los campos. Su función es proporcionar información de tipos durante el desarrollo. Las reglas de validación en tiempo de ejecución corresponden al schema de Zod.

## 4. Diferencia entre los tres elementos

| Elemento | Responsabilidad |
|---|---|
| `UserRegisterFormDto` | Define los campos y tipos que conoce TypeScript. |
| `zodResolver` | Conecta React Hook Form con las validaciones de Zod. |
| `FormData` | Prepara los campos y archivos para enviarlos al servidor. |

En resumen:

- **TypeScript** ayuda a controlar la estructura durante el desarrollo.
- **Zod** valida los datos en tiempo de ejecución.
- **FormData** prepara los datos para su envío al servidor.

Cada herramienta resuelve un problema diferente y las tres se complementan en el formulario de registro de San Luis Jobs.
