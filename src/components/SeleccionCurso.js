import React from 'react';
import '../index.css';

const SeleccionCurso = ({ onCourseSelect }) => {
  const courses = ['Matemática', 'Inglés', 'Comunicación', 'Ciencias'];
  return (
    <div className="course-screen">
      <h2>Selecciona un curso</h2>
      <div className="course-options">
        {courses.map(course => (
          <button 
            key={course}
            className="course-btn" 
            onClick={() => onCourseSelect(course.toLowerCase())} // <-- Este es el punto clave
          >
            {course}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SeleccionCurso;