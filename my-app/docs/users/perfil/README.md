# User Profile

## Descripción

Esta carpeta contiene la documentación del proceso de consulta y visualización del perfil de usuario en **San Luis Jobs**. Incluye la implementación del backend y del frontend, desde la obtención de la información del usuario hasta la visualización de sus empleos creados y guardados.

## Estructura

### Backend

Contiene la documentación de las distintas capas que intervienen en la consulta del perfil:

- **Controllers:** gestión de las solicitudes HTTP relacionadas con el perfil.
- **Services:** lógica de negocio para obtener y procesar la información del usuario.
- **Repositories:** consultas a la base de datos para recuperar información del perfil, empleos creados y empleos guardados.
- **Schema:** validación de los parámetros utilizados en las consultas, como paginación, búsqueda y ordenamiento.
- **Types:** estructuras de datos que determinan la información que puede devolverse al frontend.

### Frontend

Contiene la documentación de los componentes y el recorrido de visualización del perfil:

- **Flow:** describe el flujo general desde la solicitud de información del perfil hasta su presentación.
- **Components:** documenta los componentes encargados de mostrar la información básica, los empleos publicados y los empleos guardados, incluyendo filtros, paginación y acciones disponibles.

## Objetivo

Centralizar la documentación del proceso de perfiles de usuario, facilitando la comprensión de cómo se obtiene, procesa y presenta la información dentro de San Luis Jobs.