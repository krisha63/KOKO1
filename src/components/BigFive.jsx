import React from "react";
import ".css/BigFive.css";

export default function BigFive({ questions, currentIndex }) {
  const currentQuestion = questions[currentIndex];

  return (
    <div className="quiz-container">
      <h1 className="quiz-title">Openness Quiz</h1>
      <h2 className="quiz-question">{currentQuestion.question}</h2>

      <div className="options-container">
        {currentQuestion.options.map((option, idx) => (
          <button key={idx} className="option-btn">{option}</button>
        ))}
      </div>

      <p className="quiz-progress">
        Question {currentIndex + 1} of {questions.length}
      </p>
    </div>
  );
}

export default BigFive;