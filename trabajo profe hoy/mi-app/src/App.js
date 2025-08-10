import React from 'react';
import './App.css';

import HolaMundo from './components/HolaMundo';
import TarjetaPresentacion from './components/TarjetaPresentacion';
import Contador from './components/Contador';
import ListaTareas from './components/ListaTareas';
import FormularioUsuario from './components/FormularioUsuario';

function App() {
  return (
    <div className="App">
      <HolaMundo />

      <TarjetaPresentacion
        nombre="Maria"
        apellido="Ferraiolo"
        profesion="Desarrolladora Web"
        imagen="https://media.istockphoto.com/id/1386479313/es/foto/feliz-mujer-de-negocios-afroamericana-millennial-posando-aislada-en-blanco.jpg?s=612x612&w=0&k=20&c=JP0NBxlxG2-bdpTRPlTXBbX13zkNj0mR5g1KoOdbtO4="
      />

      <Contador />
      <ListaTareas />
      <FormularioUsuario />
    </div>
  );
}

export default App;
