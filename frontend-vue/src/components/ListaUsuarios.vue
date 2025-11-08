<template>
  <div class="lista-container">
    <h2>Lista de Usuarios</h2>
    
    <div v-if="loading" class="loading">Cargando usuarios...</div>
    
    <div v-else-if="usuarios.length === 0" class="no-data">
      No hay usuarios registrados
    </div>
    
    <table v-else class="usuarios-table">
      <thead>
        <tr>
          <th>ID</th>
          <th>Nombre</th>
          <th>Correo</th>
          <th>Fecha Creación</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="usuario in usuarios" :key="usuario.id">
          <td>{{ usuario.id }}</td>
          <td>{{ usuario.nombre }}</td>
          <td>{{ usuario.correo }}</td>
          <td>{{ formatFecha(usuario.fecha_creacion) }}</td>
        </tr>
      </tbody>
    </table>
  </div>
</template>

<script>
export default {
  name: 'ListaUsuarios',
  data() {
    return {
      usuarios: [],
      loading: true
    }
  },
  methods: {
    async obtenerUsuarios() {
      try {
        const response = await fetch('http://localhost:3000/api/usuarios');
        const data = await response.json();
        
        if (data.success) {
          this.usuarios = data.data;
        }
      } catch (error) {
        console.error('Error obteniendo usuarios:', error);
      } finally {
        this.loading = false;
      }
    },
    formatFecha(fecha) {
      return new Date(fecha).toLocaleDateString('es-ES');
    }
  },
  mounted() {
    this.obtenerUsuarios();
  }
}
</script>

<style scoped>
.lista-container {
  padding: 20px;
  max-width: 800px;
  margin: 0 auto;
}

.loading, .no-data {
  text-align: center;
  padding: 20px;
  color: #666;
}

.usuarios-table {
  width: 100%;
  border-collapse: collapse;
  margin-top: 20px;
}

.usuarios-table th,
.usuarios-table td {
  padding: 12px;
  border: 1px solid #ddd;
  text-align: left;
}

.usuarios-table th {
  background-color: #f5f5f5;
  font-weight: bold;
}

.usuarios-table tr:hover {
  background-color: #f9f9f9;
}
</style>