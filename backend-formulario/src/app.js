const express = require('express');
const cors = require('cors');
require('dotenv').config();

// Importar rutas
const usuarioRoutes = require('./routes/usuarios');

const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Importar configuración de las bases de datos
require('./config/database');

// Rutas
app.use('/api/usuarios', usuarioRoutes);

// Ruta de prueba que muestra ambas conexiones
app.get('/', (req, res) => {
  res.json({
    message: '🚀 Backend funcionando con MongoDB y PostgreSQL',
    version: '1.0.0',
    databases: {
      mongodb: 'Conectado a MongoDB Atlas',
      postgresql: 'Conectado a PostgreSQL local'
    },
    endpoints: {
      obtenerUsuarios: 'GET /api/usuarios (PostgreSQL)',
      crearUsuario: 'POST /api/usuarios (elige DB en body)'
    }
  });
});

// Iniciar servidor
app.listen(PORT, () => {
  console.log(`✅ Servidor ejecutándose en http://localhost:${PORT}`);
  console.log('📊 Bases de datos: MongoDB Atlas + PostgreSQL');
});