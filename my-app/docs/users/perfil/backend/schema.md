# PaginationSchema

## Descripción

`PaginationSchema` valida y normaliza los parámetros utilizados para filtrar las búsquedas de empleos creados y guardados desde el perfil de un usuario.

El schema contempla tres parámetros: página, búsqueda y ordenamiento.

## Código

```ts
export const PaginationSchema = z.object({
    page: z.coerce
        .number('Debe ingresar un numero')
        .int('La página debe ser un número entero.')
        .positive('La página debe ser mayor a 0.')
        .default(1),

    search: z
        .string()
        .trim()
        .optional(),

    sort: z
        .enum(['recent', 'alphabetical'], {
            error: 'Valor de orden inválido.'
        })
        .default('recent')
})
```

## Parámetros

| Campo | Tipo / validación | Comportamiento |
|---|---|---|
| `page` | Número entero positivo | Convierte el valor recibido a número. Si no se proporciona, utiliza `1`. Rechaza valores que no sean enteros o que sean menores o iguales a cero. |
| `search` | String opcional | Elimina los espacios en blanco al principio y al final. Puede omitirse. |
| `sort` | Enum: `recent` o `alphabetical` | Define el criterio de ordenamiento. Si no se proporciona, utiliza `recent`. Rechaza cualquier otro valor. |

## Uso según el perfil consultado

Los filtros disponibles dependen de la relación entre el usuario autenticado y el perfil que se está visualizando:

- **El perfil pertenece al usuario autenticado:** puede filtrar tanto los empleos creados como los empleos guardados.
- **El perfil pertenece a otro usuario:** solo puede filtrar los empleos creados, y únicamente si ese perfil es público.

## Alcance del schema

`PaginationSchema` define la validación de los parámetros de paginación, búsqueda y ordenamiento. Las reglas que determinan qué listados puede consultar una persona dependen del contexto del perfil y de los controles de acceso correspondientes; no están expresadas en este schema.
