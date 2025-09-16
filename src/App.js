import React, { useState } from 'react';
import Bienvenida from './components/Bienvenida';
import SeleccionNivel from './components/SeleccionNivel';
import SeleccionCurso from './components/SeleccionCurso';
import Ejercicio from './components/Ejercicio';
import './index.css';

const App = () => {
  const [screen, setScreen] = useState('bienvenida');
  const [selectedCourse, setSelectedCourse] = useState(null);

  // Avanzar desde Bienvenida
  const handleStart = () => {
    setScreen('nivel');
  };

  // Avanzar desde SeleccionNivel
  const handleLevelSelect = (level) => {
    setScreen('curso');
  };

  // Avanzar desde SeleccionCurso y mapear correctamente las claves
  const handleCourseSelect = (course) => {
    const courseMap = {
      matemática: 'matematica',
      inglés: 'ingles',
      comunicación: 'comunicacion',
      ciencias: 'ciencias',
    };

    setSelectedCourse(courseMap[course]);
    setScreen('ejercicio');
  };

  // Volver a cursos desde Ejercicio
  const handleBackToCourses = () => {
    setScreen('curso');
    setSelectedCourse(null);
  };

  return (
    <div className="container">
      {/* Bienvenida */}
      <div className={`card welcome-screen ${screen === 'bienvenida' ? 'active' : ''}`}>
        <Bienvenida onStart={handleStart} />
      </div>

      {/* Seleccion Nivel */}
      <div className={`card level-screen ${screen === 'nivel' ? 'active' : ''}`}>
        <SeleccionNivel onLevelSelect={handleLevelSelect} />
      </div>

      {/* Seleccion Curso */}
      <div className={`card course-screen ${screen === 'curso' ? 'active' : ''}`}>
        <SeleccionCurso onCourseSelect={handleCourseSelect} />
      </div>

      {/* Ejercicio */}
      <div className={`card exercise-screen ${screen === 'ejercicio' ? 'active' : ''}`}>
        {selectedCourse ? (
          <Ejercicio course={selectedCourse} onBack={handleBackToCourses} />
        ) : (
          <p>Cargando pregunta...</p>
        )}
      </div>
    </div>
  );
};

export default App;


