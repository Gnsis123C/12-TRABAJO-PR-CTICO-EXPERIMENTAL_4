📋 Sistema de Gestión de Usuarios
Sistema full-stack para gestión de usuarios con soporte para MongoDB y PostgreSQL.

🚀 Características
✅ Frontend en React con Vite

✅ Backend en Node.js con Express

✅ Soporte para MongoDB Atlas (nube)

✅ Soporte para PostgreSQL (local con Docker)

✅ CRUD completo de usuarios

✅ Selector de base de datos en tiempo real

📋 Prerrequisitos
Node.js (v16 o superior)

Docker y Docker Desktop

npm o yarn

🛠️ Instalación
1. Clonar el repositorio
bash
git clone [url-del-repositorio]
cd [nombre-del-proyecto]
2. Configurar el Backend
bash
# Navegar al directorio del backend
cd backend-formulario

# Instalar dependencias
npm install

# Configurar variables de entorno
cp env .env
3. Configurar el Frontend
bash
# Navegar al directorio del frontend (desde la raíz)
cd frontend-react

# Instalar dependencias
npm install
⚙️ Configuración
Variables de Entorno (Backend)
Crea un archivo .env en backend-formulario/ con:

env
# Servidor
PORT=3000

# MongoDB Atlas
MONGODB_URI=mongodb+srv://usuario:password@cluster.mongodb.net/tudatabase

# PostgreSQL Local
DB_HOST=localhost
DB_PORT=5432
DB_NAME=usuarios_db
DB_USER=postgres
DB_PASSWORD=password123
Configurar PostgreSQL con Docker
bash
# Ejecutar contenedor de PostgreSQL
docker run --name postgres-db \
  -e POSTGRES_PASSWORD=password123 \
  -e POSTGRES_DB=usuarios_db \
  -p 5432:5432 \
  -d postgres:13

# Verificar que esté ejecutándose
docker ps
🚀 Ejecución
Opción 1: Ejecutar por separado
Backend (Terminal 1):
bash
cd backend-formulario
npm run dev
Frontend (Terminal 2):
bash
cd frontend-react
npm run dev
Opción 2: Ejecutar con scripts (recomendado)
Desde la raíz del proyecto, ejecuta:

bash
# Ejecutar ambos simultáneamente (si está configurado)
npm run dev:fullstack
📡 URLs de la Aplicación
Frontend: http://localhost:5173

Backend: http://localhost:3000

API Documentation: http://localhost:3000/api

🗄️ Estructura del Proyecto
text
proyecto/
├── backend-formulario/
│   ├── src/
│   │   ├── config/
│   │   │   └── database.js
│   │   ├── controllers/
│   │   │   └── usuarioController.js
│   │   ├── models/
│   │   │   └── Usuario.js
│   │   └── routes/
│   │       └── usuarios.js
│   ├── app.js
│   └── package.json
├── frontend-react/
│   ├── src/
│   │   ├── components/
│   │   │   ├── FormularioUsuarios.jsx
│   │   │   └── ListaUsuarios.jsx
│   │   └── App.jsx
│   └── package.json
└── README.md
