# Frontend: componentes del registro

## `UserInputs`

### Responsabilidad

`UserInputs` renderiza los campos y controles de entrada del formulario de registro. Recibe desde `UserRegisterForm` las funciones y los estados necesarios para integrarse con `react-hook-form` y controlar las opciones adicionales.

No realiza directamente la petición al backend ni coordina el flujo completo de creación de la cuenta.

## Propiedades (`UserInputsProps`)

| Propiedad | Tipo | Descripción |
|---|---|---|
| `serverError` | `{ status: number; message: string }` | Contiene el estado y el mensaje del error del servidor. Se muestra el mensaje cuando no está vacío. |
| `errors` | `FieldErrors<UserRegisterFormDto>` | Errores de validación administrados por `react-hook-form`. |
| `register` | `UseFormRegister<UserRegisterFormDto>` | Registra los campos del formulario en `react-hook-form`. |
| `reset` | `UseFormReset<UserRegisterFormDto>` | Restablece los valores administrados por `react-hook-form`. |
| `userOptions` | `UserRegisterOptions` | Estado que determina qué opciones adicionales están habilitadas. |
| `setUserOptions` | `React.Dispatch<React.SetStateAction<UserRegisterOptions>>` | Función para actualizar las opciones adicionales. |

## Estado interno

| Estado | Tipo | Responsabilidad |
|---|---|---|
| `showPassword` | `boolean` | Alterna la visibilidad del campo de contraseña. |
| `showPassword2` | `boolean` | Alterna la visibilidad del campo de confirmación de contraseña. |

Ambos estados comienzan en `false`.

## Campos del formulario

Los campos se conectan con `react-hook-form` mediante `register`.

### Email

- Etiqueta: `Email`.
- Tipo: `email`.
- Nombre registrado: `email`.
- Muestra `errors.email.message` cuando existe un error.

### Nombre de usuario

- Etiqueta: `Nombre de usuario`.
- Tipo: `text`.
- Nombre registrado: `username`.
- Muestra `errors.username.message` cuando existe un error.

### Contraseña

- Nombre registrado: `password`.
- El tipo alterna entre `password` y `text` según `showPassword`.
- Incluye un botón para mostrar u ocultar el valor.
- Muestra `errors.password.message` cuando existe un error.

### Confirmación de contraseña

- Nombre registrado: `password2`.
- El tipo alterna entre `password` y `text` según `showPassword2`.
- Incluye un botón para mostrar u ocultar el valor.
- Muestra `errors.password2.message` cuando existe un error.

## Opciones adicionales

Las opciones se controlan mediante botones de tipo radio y el estado `userOptions`, recibido desde el componente padre.

### Descripción

Pregunta: `¿Querés agregar una descripción?`

- Al seleccionar `Sí`, `userOptions.description` pasa a `true` y se muestra un `textarea` registrado como `description`.
- Al seleccionar `No`, el valor pasa a `false` y el `textarea` deja de mostrarse.
- Si existe `errors.description`, se muestra su mensaje.

### Imagen de perfil

Pregunta: `¿Querés agregar una imagen de perfil?`

- Al seleccionar `Sí`, `userOptions.pic` pasa a `true` y se muestra el selector de archivo.
- Al seleccionar `No`, el valor pasa a `false` y el selector deja de mostrarse.

Cuando está habilitado, la interfaz informa los formatos JPG, PNG y WEBP y un tamaño máximo de 5 MB. El input utiliza `accept=".jpg,.jpeg,.png,.webp"` y se registra como `file`.

Si existe `errors.file`, se muestra su mensaje.

### CV

Pregunta: `¿Querés agregar un CV?`

- Al seleccionar `Sí`, `userOptions.cv` pasa a `true` y se muestra el selector de archivo.
- Al seleccionar `No`, el valor pasa a `false` y el selector deja de mostrarse.

Cuando está habilitado, la interfaz informa los formatos PDF, DOC y DOCX y un tamaño máximo de 10 MB. El input utiliza `accept=".pdf,.doc,.docx"` y se registra como `cvFile`.

Si existe `errors.cvFile`, se muestra su mensaje.

## Errores del servidor

Cuando `serverError.message` contiene un valor, el componente muestra ese mensaje en el área destinada a errores del servidor.

Aunque recibe `serverError.status`, el componente no utiliza ese valor para decidir qué mensaje mostrar en el código documentado.

## Acciones

### Registrarse

El botón `Registrarse` tiene `type="submit"`. Permite enviar el formulario y delega el procesamiento al `onSubmit` del formulario padre.

### Limpiar

El botón `Limpiar`:

1. Ejecuta `reset()` para restablecer los valores administrados por `react-hook-form`.
2. Restablece `userOptions` a sus valores iniciales:

```ts
{
    pic: false,
    cv: false,
    description: false
}
```

## Dependencia del componente padre

`UserInputs` depende de `UserRegisterForm` para recibir la integración con `react-hook-form`, los errores de validación y del servidor, el estado de las opciones adicionales y sus funciones de actualización y limpieza.

La coordinación del registro, la aceptación de términos y el envío al backend se documentan en `frontend/flow.md`.
