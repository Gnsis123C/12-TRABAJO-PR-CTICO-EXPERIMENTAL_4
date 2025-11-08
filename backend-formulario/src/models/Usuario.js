const { pgPool } = require('../config/database');
const mongoose = require('mongoose');

// Si quieres mantener el modelo de MongoDB también:
const usuarioMongoSchema = new mongoose.Schema({
  nombre: { type: String, required: true },
  correo: { type: String, required: true, unique: true },
  contraseña: { type: String, required: true },
  fecha_creacion: { type: Date, default: Date.now }
});

const UsuarioMongo = mongoose.model('Usuario', usuarioMongoSchema);

// Clase para PostgreSQL
class UsuarioPostgreSQL {
  // Obtener todos los usuarios
  static async getAll() {
    try {
      const result = await pgPool.query(
        'SELECT id, nombre, correo, fecha_creacion FROM usuarios ORDER BY id DESC'
      );
      return result.rows;
    } catch (error) {
      throw error;
    }
  }

  // Crear nuevo usuario
  static async create(nombre, correo, contraseña) {
    try {
      const query = `
        INSERT INTO usuarios (nombre, correo, contraseña) 
        VALUES ($1, $2, $3) 
        RETURNING id, nombre, correo, fecha_creacion
      `;
      const values = [nombre, correo, contraseña];
      const result = await pgPool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Buscar usuario por email
  static async findByEmail(correo) {
    try {
      const result = await pgPool.query(
        'SELECT * FROM usuarios WHERE correo = $1',
        [correo]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Actualizar usuario
  static async update(id, nombre, correo) {
    try {
      const query = `
        UPDATE usuarios 
        SET nombre = $1, correo = $2 
        WHERE id = $3 
        RETURNING id, nombre, correo, fecha_creacion
      `;
      const values = [nombre, correo, id];
      const result = await pgPool.query(query, values);
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }

  // Eliminar usuario
  static async delete(id) {
    try {
      const result = await pgPool.query(
        'DELETE FROM usuarios WHERE id = $1',
        [id]
      );
      return result.rowCount > 0;
    } catch (error) {
      throw error;
    }
  }

  // Obtener usuario por ID
  static async findById(id) {
    try {
      const result = await pgPool.query(
        'SELECT id, nombre, correo, fecha_creacion FROM usuarios WHERE id = $1',
        [id]
      );
      return result.rows[0];
    } catch (error) {
      throw error;
    }
  }
}

// Exportar ambos modelos si los necesitas
module.exports = {
  UsuarioPostgreSQL,
  UsuarioMongo
};