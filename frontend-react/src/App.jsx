import React, { useState, useEffect } from 'react';
import FormularioUsuarios from './components/FormularioUsuarios';
import ListaUsuarios from './components/ListaUsuarios';
import './App.css';

function App() {
  const [refreshList, setRefreshList] = useState(0);
  const [conexion, setConexion] = useState('mongodb');

  const handleUsuarioCreado = () => {
    setRefreshList(prev => prev + 1);
  };

  return (
    <div className="App">
      <header className="app-header">
       
        <h1>🚀 Sistema de Gestión de Usuarios con React</h1>
        <p>Administra y crea usuarios de forma fácil y segura</p>
      </header>
      
      <main className="app-main">
        <div className="form-section">
          <FormularioUsuarios conexion={conexion} setConexion={setConexion} onUsuarioCreado={handleUsuarioCreado} />
        </div>
        <div className="list-section">
          <ListaUsuarios conexion={conexion} setConexion={setConexion} key={refreshList} />
        </div>
      </main>
    </div>
  );
}

export default App;