## Rate limit por IP

El endpoint de confirmación de cuenta implementa un límite de solicitudes por dirección IP mediante la función `rateLimiter`.

Antes de aplicar el límite, verifica que se haya podido identificar la IP del cliente.

### Configuración

- Límite: 10 solicitudes.
- Ventana de tiempo: 15 minutos.
- Identificador: dirección IP del cliente.

### Comportamiento

1. Si no se puede identificar la IP del cliente, responde con HTTP `400` y el mensaje `Unable to identify client`.
2. Si la IP supera el límite permitido, responde con HTTP `429` y el mensaje `Demasiados intentos. Intente nuevamente más tarde.`
3. Si la solicitud está dentro del límite, continúa con el procesamiento del endpoint.

### Configuración utilizada

`rateLimitConfig.confirmAccount.ip`:

- `limit`: `10`
- `windowMs`: `15 * 60 * 1000` (15 minutos).