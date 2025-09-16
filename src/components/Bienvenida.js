import React from 'react';
import '../index.css';
import logo from '../assets/ubuntu.PNG';

const Bienvenida = ({ onStart }) => {
  return (
    <div className="welcome-screen">
      <div className="logo">
        <img src={logo} alt="Logo de Ubuntu" /> 
      </div>
      <h1>Bienvenido a la app educativa Ubuntu</h1>
      <button onClick={onStart}>Comenzar</button>
    </div>
  );
};

export default Bienvenida;