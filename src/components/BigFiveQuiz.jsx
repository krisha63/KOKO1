import React, { useState } from "react";
import bigFiveQuestions from "./bigFiveQuestions";

function BigFiveQuiz({ trait, onFinish }) {
  const questions = bigFiveQuestions[trait] || [];
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState([]);

  const handleAnswer = (answer) => {
    const newAnswers = [...answers, { question: questions[current].question, answer }];
    setAnswers(newAnswers);
    if (current < questions.length - 1) {
      setCurrent(current + 1);
    } else {
      onFinish(newAnswers);
    }
  };

  if (questions.length === 0) {
    return <p>No questions found for "{trait}".</p>;
  }

  return (
    <div className="quiz-container">
      <h2>{trait} Quiz</h2>
      <p>{questions[current].question}</p>
      <div className="options">
        {questions[current].options.map((opt, index) => (
          <button
            key={index}
            onClick={() => handleAnswer(opt)}
            className="option-btn"
          >
            {opt}
          </button>
        ))}
      </div>
      <p>Question {current + 1} of {questions.length}</p>
    </div>
  );
}

export default BigFiveQuiz;
