
# Create User

## Descripción general

Este módulo se encarga del proceso de registro de nuevos usuarios en San Luis Jobs.

Permite crear una cuenta proporcionando credenciales y datos básicos, con la posibilidad de agregar información adicional como una imagen de perfil, una descripción y un CV.

## Alcance

El proceso contempla:

- Validación de los datos de registro.
- Creación de la cuenta.
- Carga opcional de archivos.
- Persistencia de la información.
- Generación del token de verificación.
- Verificación de correo electrónico.
- Aceptación de términos y condiciones.

## Arquitectura general

[Diagrama del flujo de registro]

## Documentación

### Backend

- [Controller](backend/controller.md)
- [Service](backend/service.md)
- [Repository](backend/repository.md)
- [Schemas](backend/schema.md)

### Frontend

- [Flow](frontend/flow.md)
- [Components](frontend/components.md)
- [Types](frontend/types.md)

## Dependencias

- Next.js
- React
- Prisma
- PostgreSQL
- Cloudinary
- Nodemailer
