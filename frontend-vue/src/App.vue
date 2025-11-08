<template>
  <div id="app">
    <header class="app-header">
      <h1>Sistema de Usuarios - Vue</h1>
    </header>
    
    <main class="app-main">
      <FormularioUsuarios @usuario-creado="actualizarLista" />
      <ListaUsuarios ref="listaUsuarios" />
    </main>
  </div>
</template>

<script>
import FormularioUsuarios from './components/FormularioUsuarios.vue'
import ListaUsuarios from './components/ListaUsuarios.vue'

export default {
  name: 'App',
  components: {
    FormularioUsuarios,
    ListaUsuarios
  },
  methods: {
    actualizarLista() {
      this.$refs.listaUsuarios.obtenerUsuarios();
    }
  }
}
</script>

<style>
* {
  margin: 0;
  padding: 0;
  box-sizing: border-box;
}

body {
  font-family: 'Arial', sans-serif;
  background-color: #f8f9fa;
}

#app {
  min-height: 100vh;
}

.app-header {
  background-color: #343a40;
  color: white;
  padding: 20px;
  text-align: center;
}

.app-header h1 {
  margin: 0;
}

.app-main {
  padding: 20px 0;
}
</style>