# Repository — Confirmación de cuenta

Este documento describe dos operaciones del repositorio utilizadas en el proceso de confirmación de cuenta.

## 1. `findById`

```ts
findById: async (id: number): Promise<User | null> =>
    await prisma.user.findUnique({
        where: { id }
    }),
```

Busca un usuario en la base de datos utilizando su identificador (`id`).

- **Parámetro:** `id`, de tipo `number`.
- **Operación Prisma:** `prisma.user.findUnique()`.
- **Criterio de búsqueda:** campo `id`.
- **Retorno:** una instancia de `User` si encuentra el registro, o `null` si no existe.

Esta operación permite recuperar un usuario a partir de su identificador único.

## 2. `delete`

```ts
delete: async (token: string) => {
    return prisma.emailVerificationToken.delete({
        where: { token }
    })
}
```

Elimina de la base de datos un registro de `emailVerificationToken` utilizando el token como criterio de búsqueda.

- **Parámetro:** `token`, de tipo `string`.
- **Operación Prisma:** `prisma.emailVerificationToken.delete()`.
- **Criterio de búsqueda:** campo `token`.
- **Resultado:** devuelve el registro eliminado.

La operación utiliza `delete`, por lo que espera encontrar un registro que coincida con el token. Si no existe, Prisma genera un error en lugar de devolver `null`.

## Resumen

| Método | Modelo de Prisma | Búsqueda / criterio | Resultado |
|---|---|---|---|
| `findById` | `user` | `id` | `User` o `null` |
| `delete` | `emailVerificationToken` | `token` | Registro eliminado; error si no existe |

Estos métodos pertenecen a la capa de repositorio: encapsulan las operaciones de acceso a datos realizadas mediante Prisma.
