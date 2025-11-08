import React, { useState, useEffect } from 'react';
import './ListaUsuarios.css';

const ListaUsuarios = ({ conexion, setConexion, onUsuarioCreado }) => {
  const [usuarios, setUsuarios] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const obtenerUsuarios = async () => {
    try {
      setLoading(true);
      setError(null);

      let conexionUrl = 'http://localhost:3000/api/usuarios';
      if (conexion === 'mongodb') {
        conexionUrl += '/mongodb';
      }
      const response = await fetch(conexionUrl);
      
      if (!response.ok) {
        throw new Error(`Error ${response.status}: ${response.statusText}`);
      }
      
      const data = await response.json();
      
      if (data.success) {
        setUsuarios(data.data);
      } else {
        throw new Error(data.message || 'Error al obtener usuarios');
      }
    } catch (error) {
      console.error('Error obteniendo usuarios:', error);
      setError(error.message);
    } finally {
      setLoading(false);
    }
  };

  const eliminarUsuario = async (id) => {
    if (!window.confirm('¿Estás seguro de que quieres eliminar este usuario?')) {
      return;
    }

    try {
      let conexionUrl = 'http://localhost:3000/api/usuarios';
      if (conexion === 'mongodb') {
        conexionUrl += '/mongodb';
      }
      
      const response = await fetch(`${conexionUrl}/${id}`, {
        method: 'DELETE'
      });
      
      const data = await response.json();
      
      if (data.success) {
        // Mostrar notificación de éxito
        mostrarNotificacion('Usuario eliminado exitosamente', 'success');
        // Recargar la lista
        obtenerUsuarios();
      } else {
        throw new Error(data.message || 'Error al eliminar usuario');
      }
    } catch (error) {
      console.error('Error eliminando usuario:', error);
      mostrarNotificacion('Error al eliminar usuario', 'error');
    }
  };

  const mostrarNotificacion = (mensaje, tipo = 'info') => {
    const notification = document.createElement('div');
    notification.className = `notification notification-${tipo}`;
    notification.textContent = mensaje;
    
    document.body.appendChild(notification);
    
    setTimeout(() => notification.classList.add('show'), 100);
    
    setTimeout(() => {
      notification.classList.remove('show');
      setTimeout(() => {
        if (document.body.contains(notification)) {
          document.body.removeChild(notification);
        }
      }, 300);
    }, 4000);
  };

  const formatearFecha = (fecha) => {
    return new Date(fecha).toLocaleDateString('es-ES', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };


  useEffect(() => {
    obtenerUsuarios();
  }, [conexion]);

  if (loading) {
    return (
      <div className="lista-container">
        <div className="loading-state">
          <div className="spinner"></div>
          <p>Cargando usuarios...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="lista-container">
        <div className="error-state">
          <span className="error-icon">⚠️</span>
          <h3>Error al cargar usuarios</h3>
          <p>{error}</p>
          <button onClick={obtenerUsuarios} className="retry-btn">
            Reintentar
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="lista-container">
      <div className="lista-header">
        <h2>📊 Lista de Usuarios en {conexion}</h2>
        <div className="lista-stats">
          <span className="stat-badge">
            Total: {usuarios.length} usuario{usuarios.length !== 1 ? 's' : ''}
          </span>
          <button onClick={obtenerUsuarios} className="refresh-btn">
            🔄 Actualizar
          </button>
        </div>
      </div>

      {usuarios.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">👥</div>
          <h3>No hay usuarios registrados</h3>
          <p>Los usuarios que crees aparecerán aquí</p>
        </div>
      ) : (
        <div className="table-container">
          <table className="usuarios-table">
            <thead>
              <tr>
                <th>ID</th>
                <th>Nombre</th>
                <th>Correo</th>
                <th>Fecha de Registro</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario, index) => (
                <tr key={usuario?.id || usuario?._id } className="usuario-row">
                  <td className="usuario-id">#{usuario?.id || index + 1}</td>
                  <td className="usuario-nombre">
                    <div className="user-avatar">
                      {usuario?.nombre?.charAt(0).toUpperCase()}
                    </div>
                    {usuario.nombre}
                  </td>
                  <td className="usuario-correo">{usuario.correo}</td>
                  <td className="usuario-fecha">
                    {formatearFecha(usuario.fecha_creacion)}
                  </td>
                  <td className="usuario-acciones">
                    <button
                      onClick={() => eliminarUsuario(usuario?.id || usuario?._id)}
                      className="btn-eliminar"
                      title="Eliminar usuario"
                    >
                      🗑️ Eliminar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default ListaUsuarios;