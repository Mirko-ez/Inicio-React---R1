import React, { useState } from 'react';
import './ListaTareas.css';

function ListaTareas() {
  const [tarea, setTarea] = useState('');
  const [tareas, setTareas] = useState([]);

  const agregarTarea = () => {
    if (tarea.trim() !== '') {
      setTareas([...tareas, { texto: tarea, completada: false }]);
      setTarea('');
    }
  };

  const toggleCompletada = (index) => {
    const nuevas = [...tareas];
    nuevas[index].completada = !nuevas[index].completada;
    setTareas(nuevas);
  };

  return (
    <div className="lista-tareas-wrapper">
      <h2>Lista de Tareas</h2>
      <div className="input-container">
        <input
          type="text"
          value={tarea}
          onChange={(e) => setTarea(e.target.value)}
          placeholder="Nueva tarea"
          className="input-nueva-tarea"
        />
        <button onClick={agregarTarea} className="boton-agregar">
          Agregar
        </button>
      </div>

      <ul className="lista-tareas">
        {tareas.map((t, i) => (
          <li key={i} className="item-tarea">
            <input
              type="checkbox"
              checked={t.completada}
              onChange={() => toggleCompletada(i)}
              className="checkbox-tarea"
            />
            <span>{t.texto}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ListaTareas;
