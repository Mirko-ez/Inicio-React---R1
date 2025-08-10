import React, { useState } from 'react';

function FormularioUsuario() {
  const [nombre, setNombre] = useState('');
  const [enviado, setEnviado] = useState(false);

  const manejarEnvio = (e) => {
    e.preventDefault();
    if (nombre.trim() !== '') {
      setEnviado(true);
    }
  };

  return (
    <div>
      <form onSubmit={manejarEnvio}>
        <input
          type="text"
          placeholder="Ingresá tu nombre"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
        />
        <button type="submit">Enviar</button>
      </form>
      
      {enviado && (
        <h3 style={{ marginTop: '20px' }}>¡Bienvenido, {nombre}!</h3>
      )}
    </div>
  );
}

export default FormularioUsuario;
