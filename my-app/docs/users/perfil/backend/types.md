# UserInfoDto

## Descripción

`UserInfoDto` define la estructura de los datos que se pueden devolver al consultar la información del perfil de un usuario.

Se utiliza al construir el objeto de respuesta para controlar qué propiedades forman parte de la información expuesta. La información incluida depende de si el perfil consultado pertenece al propio usuario o a otra persona y de la visibilidad configurada para ese perfil.

## Type

```ts
export type UserInfoDto = {
    username: string
    email?:string
    description?: string | null
    pic:string
    isPublic: boolean
    jobs?:{id:number, title:string, state?:JobState, date: Date}[]
    savedJobs?:{id:number, title:string, state:JobState, date: Date}[]
}
```

## Propiedades

| Propiedad | Tipo | Descripción |
|---|---|---|
| `username` | `string` | Nombre de usuario. |
| `email` | `string` opcional | Correo electrónico del usuario. |
| `description` | `string \| null` opcional | Descripción del perfil. Puede ser una cadena o `null`. |
| `pic` | `string` | Imagen del perfil. |
| `isPublic` | `boolean` | Indica si el perfil es público. |
| `jobs` | Array opcional | Empleos creados por el usuario. Cada elemento contiene `id`, `title`, `state` opcional y `date`. |
| `savedJobs` | Array opcional | Empleos guardados por el usuario. Cada elemento contiene `id`, `title`, `state` y `date`. |

`JobState` corresponde al tipo utilizado para representar el estado de un empleo.

## Construcción del objeto de respuesta

El objeto se construye inicialmente con los datos básicos del perfil:

```ts
const userInfo: UserInfoDto = {
    username: userData.username,
    pic: userData.pic,
    isPublic: userData.visibility
}
```

Luego se comprueba si el perfil pertenece a otro usuario y no es público:

```ts
if (user.id !== userData.id && !userData.visibility) {
    return userInfo
}
```

Si se cumple esa condición, se devuelve el objeto inicial. Por lo tanto, la respuesta contiene únicamente:

- `username`
- `pic`
- `isPublic`

Si la condición no se cumple, se agregan los datos adicionales:

```ts
userInfo.email = userData.email
userInfo.description = userData.description

return userInfo
```

En ese caso, también se incluyen `email` y `description`.

## Reglas de información devuelta

| Situación | Información devuelta por este fragmento |
|---|---|
| El usuario consulta su propio perfil | `username`, `pic`, `isPublic`, `email` y `description`. |
| Consulta el perfil de otra persona y es privado | Solo `username`, `pic` e `isPublic`. |
| Consulta el perfil de otra persona y es público | `username`, `pic`, `isPublic`, `email` y `description`. |

## Propiedades de empleos

El type también contempla dos colecciones opcionales:

- `jobs`: permite representar los empleos creados por el usuario.
- `savedJobs`: permite representar los empleos guardados por el usuario.

Cada colección tiene su propia estructura de datos. En el fragmento de construcción compartido todavía no se asignan estas propiedades; únicamente se construyen los datos básicos y, según la condición, se agregan `email` y `description`.

## Alcance

`UserInfoDto` establece el formato permitido para el objeto de información del perfil. El fragmento de construcción mostrado aplica una regla de visibilidad para decidir si se devuelven los datos básicos o también el correo electrónico y la descripción.

La inclusión de `jobs` y `savedJobs` no está implementada en el fragmento compartido, por lo que no se describe aquí cómo ni cuándo se agregan esas colecciones.
