const { UsuarioPostgreSQL, UsuarioMongo } = require('../models/Usuario');

// Obtener todos los usuarios (PostgreSQL)
const obtenerUsuarios = async (req, res) => {
  try {
    const usuarios = await UsuarioPostgreSQL.getAll();
    
    res.json({
      success: true,
      data: usuarios,
      total: usuarios.length,
      database: 'PostgreSQL'
    });
  } catch (error) {
    console.error('Error obteniendo usuarios:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener usuarios de MongoDB
const obtenerUsuariosMongo = async (req, res) => {
  try {
    const usuarios = await UsuarioMongo.find();
    
    res.json({
      success: true,
      data: usuarios,
      total: usuarios.length,
      database: 'MongoDB'
    });
  } catch (error) {
    console.error('Error obteniendo usuarios MongoDB:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Crear usuario
const crearUsuario = async (req, res) => {
  try {
    const { nombre, correo, contraseña, database = 'postgresql' } = req.body;

    if (!nombre || !correo || !contraseña) {
      return res.status(400).json({
        success: false,
        message: 'Todos los campos son obligatorios'
      });
    }

    let nuevoUsuario;

    if (database === 'mongodb') {
      nuevoUsuario = await UsuarioMongo.create({ nombre, correo, contraseña });
    } else {
      nuevoUsuario = await UsuarioPostgreSQL.create(nombre, correo, contraseña);
    }

    res.status(201).json({
      success: true,
      message: 'Usuario creado exitosamente',
      data: nuevoUsuario,
      database: database === 'mongodb' ? 'MongoDB' : 'PostgreSQL'
    });

  } catch (error) {
    console.error('Error creando usuario:', error);
    
    if (error.code === '23505' || error.code === 11000) {
      res.status(400).json({
        success: false,
        message: 'El correo electrónico ya está registrado'
      });
    } else {
      res.status(500).json({
        success: false,
        message: 'Error interno del servidor'
      });
    }
  }
};

// Actualizar usuario
const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, correo } = req.body;

    if (!nombre || !correo) {
      return res.status(400).json({
        success: false,
        message: 'Nombre y correo son obligatorios'
      });
    }

    const usuarioActualizado = await UsuarioPostgreSQL.update(id, nombre, correo);

    if (!usuarioActualizado) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuario actualizado exitosamente',
      data: usuarioActualizado
    });

  } catch (error) {
    console.error('Error actualizando usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Eliminar usuario
const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;

    const eliminado = await UsuarioPostgreSQL.delete(id);

    if (!eliminado) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuario eliminado exitosamente'
    });

  } catch (error) {
    console.error('Error eliminando usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Obtener usuario por ID
const obtenerUsuarioPorId = async (req, res) => {
  try {
    const { id } = req.params;

    const usuario = await UsuarioPostgreSQL.findById(id);

    if (!usuario) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      data: usuario
    });

  } catch (error) {
    console.error('Error obteniendo usuario:', error);
    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// Eliminar usuario en MongoDB
const eliminarUsuarioMongo = async (req, res) => {
  try {
    const { id } = req.params;

    const usuarioEliminado = await UsuarioMongo.findByIdAndDelete(id);

    if (!usuarioEliminado) {
      return res.status(404).json({
        success: false,
        message: 'Usuario no encontrado'
      });
    }

    res.json({
      success: true,
      message: 'Usuario eliminado exitosamente',
      data: usuarioEliminado,
      database: 'MongoDB'
    });
  } catch (error) {
    console.error('Error eliminando usuario MongoDB:', error);

    if (error.name === 'CastError') {
      return res.status(400).json({
        success: false,
        message: 'ID de usuario inválido'
      });
    }

    res.status(500).json({
      success: false,
      message: 'Error interno del servidor'
    });
  }
};

// ✅ EXPORTAR TODOS los métodos que usa routes/usuarios.js
module.exports = {
  obtenerUsuarios,
  obtenerUsuariosMongo,
  crearUsuario,
  actualizarUsuario,
  eliminarUsuario,
  obtenerUsuarioPorId,
  eliminarUsuarioMongo
};