import React from 'react';
import '../index.css';

const SeleccionNivel = ({ onLevelSelect }) => {
  return (
    <div className="level-screen">
      <h2>Selecciona tu nivel</h2>
      <button className="level-btn" onClick={() => onLevelSelect('primaria')}>Primaria</button>
      <button className="level-btn" onClick={() => onLevelSelect('secundaria')}>Secundaria</button>
    </div>
  );
};

export default SeleccionNivel;