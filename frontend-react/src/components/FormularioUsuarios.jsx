import React, { useState, useEffect } from 'react';
import './FormularioUsuarios.css';

const FormularioUsuarios = ({ conexion, setConexion, onUsuarioCreado }) => {
  const [formData, setFormData] = useState({
    nombre: '',
    correo: '',
    contraseña: '',
    database: 'mongodb'
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setConexion();
  };

  const handleChangeSelect = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
    setConexion(e.target.value);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    try {
      const response = await fetch('http://localhost:3000/api/usuarios', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(formData)
      });

      const result = await response.json();
      
      if (result.success) {
        alert(`✅ Usuario creado exitosamente en ${result.database}`);
        // Limpiar formulario
        setFormData({
          nombre: '',
          correo: '',
          contraseña: '',
          database: 'mongodb'
        });
      } else {
        alert(`❌ Error: ${result.message}`);
      }
    } catch (error) {
      console.error('Error:', error);
      alert('❌ Error al crear usuario');
    }
  };


  return (
    <div className="crear-usuario-container">
      <h1>Crear Nuevo Usuario, {conexion}</h1>
      <p className="subtitle">Completa la información para registrar un nuevo usuario</p>
      
      <form onSubmit={handleSubmit} className="usuario-form">
        {/* Nombre */}
        <div className="form-section">
          <label className="form-label">Nombre Completo *</label>
          <div className="input-container">
            <input
              type="text"
              name="nombre"
              value={formData.nombre}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* Correo */}
        <div className="form-section">
          <label className="form-label">Correo Electrónico *</label>
          <div className="input-container">
            <input
              type="email"
              name="correo"
              value={formData.correo}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* Contraseña */}
        <div className="form-section">
          <label className="form-label">Contraseña *</label>
          <div className="input-container">
            <input
              type="password"
              name="contraseña"
              value={formData.contraseña}
              onChange={handleChange}
              className="form-input"
              required
            />
          </div>
        </div>

        {/* Selector de Base de Datos - Mismo estilo que los otros campos */}
        <div className="form-section">
          <label className="form-label">Base de Datos *</label>
          <div className="input-container">
            <select 
              name="database" 
              value={formData.database}
              onChange={handleChangeSelect}
              className="form-input database-selector"
            >
              <option value="mongodb">MongoDB Atlas</option>
              <option value="postgresql">PostgreSQL</option>
            </select>
          </div>
        </div>

        {/* Línea separadora */}
        <div className="separator"></div>

        {/* Botón de enviar */}
        <button type="submit" className="submit-button">
          Crear Usuario
        </button>
      </form>
    </div>
  );
};

export default FormularioUsuarios;