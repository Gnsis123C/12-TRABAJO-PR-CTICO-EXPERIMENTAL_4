<template>
  <div class="form-container">
    <h2>Crear Usuario</h2>
    <form @submit.prevent="crearUsuario" class="form">
      <div class="form-group">
        <label for="nombre">Nombre Completo:</label>
        <input
          type="text"
          id="nombre"
          v-model="formData.nombre"
          required
          placeholder="Ej: Genesis More"
        />
      </div>
      
      <div class="form-group">
        <label for="correo">Correo Electrónico:</label>
        <input
          type="email"
          id="correo"
          v-model="formData.correo"
          required
          placeholder="Ej: genesis@example.com"
        />
      </div>
      
      <div class="form-group">
        <label for="contraseña">Contraseña:</label>
        <input
          type="password"
          id="contraseña"
          v-model="formData.contraseña"
          required
          placeholder="Ingresa tu contraseña"
        />
      </div>

      <button type="submit" class="btn-submit">
        Crear Usuario
      </button>
    </form>
  </div>
</template>

<script>
export default {
  name: 'FormularioUsuarios',
  data() {
    return {
      formData: {
        nombre: '',
        correo: '',
        contraseña: ''
      }
    }
  },
  methods: {
    async crearUsuario() {
      try {
        console.log('Enviando datos:', this.formData);

        const response = await fetch('http://localhost:3000/api/usuarios', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
          },
          body: JSON.stringify(this.formData)
        });

        const data = await response.json();
        console.log('Respuesta del servidor:', data);
        
        if (data.success) {
          alert('Usuario creado exitosamente!');
          this.formData = { nombre: '', correo: '', contraseña: '' };
          this.$emit('usuario-creado');
        } else {
          alert('Error: ' + data.message);
        }
      } catch (error) {
        console.error('Error:', error);
        alert('Error al conectar con el servidor');
      }
    }
  }
}
</script>

<style scoped>
.form-container {
  padding: 20px;
  max-width: 500px;
  margin: 0 auto;
}

.form {
  display: flex;
  flex-direction: column;
  gap: 15px;
}

.form-group {
  display: flex;
  flex-direction: column;
}

label {
  margin-bottom: 5px;
  font-weight: bold;
}

input {
  padding: 8px;
  border-radius: 4px;
  border: 1px solid #ccc;
  font-size: 14px;
}

.btn-submit {
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

.btn-submit:hover {
  background-color: #0056b3;
}
</style>