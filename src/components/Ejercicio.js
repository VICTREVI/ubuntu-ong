import React, { useState, useEffect } from 'react';
import '../index.css';

// Preguntas por curso (varias por cada uno)
const questions = {
  matematica: [
    { question: '¿Cuánto es 2 + 2?', options: ['3', '4'], answer: '4' },
    { question: '¿Cuánto es 5 x 3?', options: ['15', '8'], answer: '15' },
    { question: '¿Qué número es mayor, 7 o 12?', options: ['7', '12'], answer: '12' },
  ],
  ingles: [
    { question: '¿Cómo se dice perro en inglés?', options: ['dog', 'cow'], answer: 'dog' },
    { question: '¿Cómo se dice casa en inglés?', options: ['house', 'car'], answer: 'house' },
    { question: '¿Qué significa "cat"?', options: ['gato', 'perro'], answer: 'gato' },
  ],
  comunicacion: [
    { question: '¿Cuál es el sujeto en "El niño juega"?', options: ['El niño', 'juega'], answer: 'El niño' },
    { question: '¿Cuál es el verbo en "María corre rápido"?', options: ['María', 'corre'], answer: 'corre' },
    { question: 'Selecciona el objeto en "Juan lee un libro"', options: ['Juan', 'un libro'], answer: 'un libro' },
  ],
  ciencias: [
    { question: '¿Qué planeta es el más grande del sistema solar?', options: ['La Tierra', 'Júpiter'], answer: 'Júpiter' },
    { question: '¿Cuál es el gas que respiramos?', options: ['Oxígeno', 'Helio'], answer: 'Oxígeno' },
    { question: '¿Qué órgano bombea sangre?', options: ['Corazón', 'Pulmón'], answer: 'Corazón' },
  ],
};

const Ejercicio = ({ course, onBack }) => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState(null);
  const [result, setResult] = useState('');
  const [isChecking, setIsChecking] = useState(false);

  const courseQuestions = questions[course];

  useEffect(() => {
    // Reiniciar cuando cambie el curso
    setCurrentIndex(0);
    setSelectedOption(null);
    setResult('');
    setIsChecking(false);
  }, [course]);

  if (!courseQuestions) return <p>Cargando preguntas...</p>;

  const questionData = courseQuestions[currentIndex];

  const handleOptionSelect = (option) => {
    if (!isChecking) setSelectedOption(option);
  };

  const handleCheck = () => {
    if (!selectedOption || isChecking) return;

    setIsChecking(true);
    const isCorrect = selectedOption === questionData.answer;
    setResult(isCorrect ? '¡Correcto! ✅' : '¡Incorrecto! ❌');

    setTimeout(() => {
      setIsChecking(false);
      setSelectedOption(null);
      setResult('');

      if (currentIndex + 1 < courseQuestions.length) {
        setCurrentIndex(currentIndex + 1); // siguiente pregunta
      } else {
        onBack(); // ya no hay más preguntas
      }
    }, 2000);
  };

  return (
    <div className="exercise-screen">
      <h2>Ejercicios</h2>
      <p>{questionData.question}</p>
      <div className="options-container">
        {questionData.options.map((option) => (
          <button
            key={option}
            className={`option-btn ${selectedOption === option ? 'selected' : ''} ${
              isChecking && option === questionData.answer ? 'correct' : ''
            } ${
              isChecking && selectedOption === option && selectedOption !== questionData.answer ? 'wrong' : ''
            }`}
            onClick={() => handleOptionSelect(option)}
            disabled={isChecking}
          >
            {option}
          </button>
        ))}
      </div>
      <button
        id="check-btn"
        onClick={handleCheck}
        disabled={!selectedOption || isChecking}
      >
        Comprobar
      </button>
      <div id="result">{result}</div>
    </div>
  );
};

export default Ejercicio;
