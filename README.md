# Zyvon Technologies — API de Proyectos

## Endpoints disponibles:

| Método | Ruta | Descripción |
|--------|------|-------------|
| GET | `/` | Health check |
| GET | `/clientes` | Obtener todos los clientes |
| GET | `/cliente/:codigo` | Buscar por código (ej: ZT-001) |
| POST | `/cliente` | Agregar nuevo cliente |
| PUT | `/clientes` | Actualizar todos (desde CRM) |
| PUT | `/cliente/:codigo` | Actualizar cliente específico |
| DELETE | `/cliente/:codigo` | Eliminar cliente |

## Deploy en Vercel:

1. Sube esta carpeta a GitHub
2. Conecta el repo en vercel.com
3. Deploy automático

## Estructura de un cliente:

```json
{
  "codigo": "ZT-001",
  "nombre": "Bodega Don Juan",
  "servicio": "Web corporativa",
  "progreso": 75,
  "estado": "En desarrollo",
  "monto": 250,
  "pagado": 250,
  "notas": "Tienda de abarrotes"
}
```
