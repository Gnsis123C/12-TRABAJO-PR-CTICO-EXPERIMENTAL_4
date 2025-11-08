const express = require('express');
const router = express.Router();
const {
  obtenerUsuarios,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuarioPorId,
  obtenerUsuariosMongo,
  eliminarUsuarioMongo
} = require('../controllers/usuarioController');

// CRUD completo
router.get('/', obtenerUsuarios);           // Obtener todos - PostreSQL
router.get('/mongodb',obtenerUsuariosMongo);    // Obtener todos - MongoDB
router.get('/:id', obtenerUsuarioPorId);    // Obtener por ID
router.post('/', crearUsuario);             // Crear
router.put('/:id', actualizarUsuario);      // Actualizar
router.delete('/:id', eliminarUsuario);     // Eliminar
router.delete('/mongodb/:id', eliminarUsuarioMongo);     // Eliminar mongoDB

module.exports = router;