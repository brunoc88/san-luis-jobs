# Información del perfil y empleos

## Descripción

Estas funciones de repositorio permiten obtener información necesaria para mostrar el perfil de un usuario y consultar sus empleos creados y guardados.

Las consultas de empleos contemplan paginación, búsqueda opcional por título y ordenamiento.

## `findByUsername`

Busca un usuario por su nombre de usuario, siempre que la cuenta esté activa y no se encuentre suspendida.

```ts
findByUsername: async (username: string) => {
    return await prisma.user.findUnique({
        where: { username, isActive: true, isSuspended: false }
    })
},
```

**Parámetro**

- `username`: nombre de usuario que se desea buscar.

**Criterios de búsqueda**

- `username`: debe coincidir con el nombre de usuario recibido.
- `isActive: true`: la cuenta debe estar activa.
- `isSuspended: false`: la cuenta no debe estar suspendida.

**Retorno**

Devuelve el registro del usuario encontrado o `null` si no existe una coincidencia.

## `findAllActiveJobsByUserId`

Obtiene los empleos activos y no suspendidos creados por un usuario.

```ts
findAllActiveJobsByUserId: async (
    userId: number,
    skip: number,
    take: number,
    search?: string,
    sort: 'recent' | 'alphabetical' = 'recent'
) => {

    return await prisma.job.findMany({
        where: {
            userId,
            isActive: true,
            isSuspended: false,
            ...(search && {
                title: {
                    startsWith: search,
                    mode: 'insensitive'
                }
            })
        },
        skip,
        take,
        orderBy: sort === 'alphabetical'
            ? { title: 'asc' }
            : { createdAt: 'desc' }
    })
},
```

**Parámetros**

- `userId`: identificador del usuario propietario de los empleos.
- `skip`: cantidad de registros que se omiten antes de devolver resultados.
- `take`: cantidad máxima de registros que se devuelven.
- `search` (opcional): texto utilizado para buscar por el comienzo del título del empleo, sin distinguir entre mayúsculas y minúsculas.
- `sort` (opcional): criterio de ordenamiento. Por defecto, utiliza `recent`.

**Criterios de búsqueda**

- Los empleos deben pertenecer al `userId` recibido.
- Solo se incluyen empleos con `isActive: true`.
- Se excluyen empleos con `isSuspended: true`.
- Si se proporciona `search`, el título debe comenzar con ese texto (`startsWith`).

**Ordenamiento**

- `recent`: ordena por `createdAt` de forma descendente, mostrando primero los empleos más recientes.
- `alphabetical`: ordena por `title` de forma ascendente.

**Retorno**

Devuelve los registros de empleos que cumplen los criterios, limitados por `skip` y `take`.

## `findSavedJobsByUserId`

Obtiene los empleos guardados por un usuario. También comprueba que el empleo relacionado esté activo y no suspendido.

```ts
findSavedJobsByUserId: async (
    userId: number,
    skip: number,
    take: number,
    search?: string,
    sort: 'recent' | 'alphabetical' = 'recent'
) => {

    return await prisma.savedJob.findMany({
        where: {
            userId,
            job: {
                isActive: true,
                isSuspended: false,
                ...(search && {
                    title: {
                        startsWith: search,
                        mode: 'insensitive'
                    }
                })
            }
        },
        skip,
        take,
        orderBy: sort === 'alphabetical'
            ? { job: { title: 'asc' } }
            : { job: { createdAt: 'desc' } },
        select: {
            job: {
                select: {
                    id: true,
                    title: true,
                    state: true,
                    createdAt: true
                }
            }
        }
    })
},
```

**Parámetros**

- `userId`: identificador del usuario que guardó los empleos.
- `skip`: cantidad de registros que se omiten antes de devolver resultados.
- `take`: cantidad máxima de registros que se devuelven.
- `search` (opcional): texto utilizado para buscar por el comienzo del título del empleo relacionado, sin distinguir entre mayúsculas y minúsculas.
- `sort` (opcional): criterio de ordenamiento. Por defecto, utiliza `recent`.

**Criterios de búsqueda**

- Los registros de `savedJob` deben pertenecer al `userId` recibido.
- El empleo relacionado debe tener `isActive: true`.
- El empleo relacionado no debe estar suspendido (`isSuspended: false`).
- Si se proporciona `search`, el título del empleo relacionado debe comenzar con ese texto (`startsWith`).

**Ordenamiento**

- `recent`: ordena por la fecha de creación del empleo relacionado (`job.createdAt`), de forma descendente.
- `alphabetical`: ordena por el título del empleo relacionado (`job.title`), de forma ascendente.

**Datos seleccionados**

La consulta no devuelve todos los campos del empleo. Mediante `select`, obtiene únicamente:

- `id`
- `title`
- `state`
- `createdAt`

El resultado corresponde a registros de `savedJob` que contienen la información seleccionada del empleo relacionado en la propiedad `job`.

## Relación con el perfil del usuario

En conjunto, estas funciones permiten:

1. Buscar al usuario mediante su nombre de usuario, aplicando los filtros de cuenta activa y no suspendida.
2. Obtener los empleos activos y no suspendidos que creó ese usuario.
3. Obtener los empleos que guardó, siempre que los empleos relacionados continúen activos y no suspendidos.

Las consultas de empleos admiten paginación, búsqueda por prefijo del título y ordenamiento por fecha o alfabéticamente.

## Consideraciones

- Estas funciones realizan consultas al repositorio mediante Prisma; no se documenta aquí la lógica de autorización ni las condiciones de visibilidad del perfil.
- `findByUsername` utiliza `findUnique`. En Prisma, los campos de `where` de `findUnique` deben identificar un campo único o una combinación única definida en el modelo. Conviene verificar el esquema de Prisma para confirmar que la consulta corresponde a las restricciones únicas declaradas para `User`.
