# API de tareas

Backend de práctica para administrar tareas mediante una API REST. La aplicación permite consultar, crear, actualizar y eliminar tareas, que se almacenan en MongoDB.

## Tecnologías

- **Node.js**: entorno de ejecución; el proyecto utiliza módulos ES.
- **Express 5**: servidor HTTP y definición de rutas.
- **Mongoose 9**: conexión con MongoDB y modelo de datos.
- **MongoDB**: base de datos local `tarea`.
- **pnpm 12.26.0**: gestor de paquetes indicado por el proyecto.

## Estructura del proyecto

```text
.
├── config/
│   └── db.js                  # Conexión con MongoDB
├── models/
│   └── tarea.js               # Esquema y modelo de tarea
├── routes/
│   └── tareas.routes.js       # Endpoints de la API
├── index.js                   # Configuración e inicio del servidor
├── package.json               # Dependencias y configuración del proyecto
└── pnpm-lock.yaml             # Versiones fijadas de dependencias
```

## Requisitos

- Node.js instalado.
- pnpm 12.26.0.
- MongoDB instalado y en ejecución en `127.0.0.1:27017`.

La aplicación se conecta a la base de datos `tarea` usando `mongodb://127.0.0.1:27017/tarea`.

## Instalación y ejecución local

1. Clona el repositorio y entra en su directorio:

   ```bash
   git clone https://github.com/rollingcodeschool/web27_backend_tareas.git
   cd web27_backend_tareas
   ```

2. Activa Corepack y usa la versión de pnpm indicada por el proyecto:

   ```bash
   corepack enable
   corepack prepare pnpm@12.26.0 --activate
   ```

3. Instala las dependencias:

   ```bash
   pnpm install
   ```

4. Asegúrate de que MongoDB esté en ejecución y arranca el servidor:

   ```bash
   node index.js
   ```

El servidor queda disponible en `http://localhost:3000`.

## Endpoints disponibles

Todas las rutas usan el prefijo `/api/tarea`.

| Método | Ruta | Descripción |
| --- | --- | --- |
| `GET` | `/api/tarea/` | Devuelve la lista de tareas y el total. |
| `POST` | `/api/tarea/` | Crea una tarea. Requiere `title` y `description`. |
| `PUT` | `/api/tarea/:id` | Actualiza una tarea identificada por su ID. Admite `title`, `description` y `done`. |
| `DELETE` | `/api/tarea/:id` | Elimina una tarea identificada por su ID. |

Ejemplo para crear una tarea:

```bash
curl -X POST http://localhost:3000/api/tarea/ \
  -H "Content-Type: application/json" \
  -d '{"title":"Preparar entrega","description":"Revisar el proyecto"}'
```

Las tareas incluyen `title`, `description` y `done` (inicialmente `false`), además de las marcas de tiempo que agrega Mongoose.
