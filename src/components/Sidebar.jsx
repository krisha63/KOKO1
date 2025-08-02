import React, { useState } from "react";
import "./css/StartTest.css";

const scaleOptions = [
  { value: 1, label: "" },
  { value: 2, label: "" },
  { value: 3, label: "" },
  { value: 4, label: "" },
  { value: 5, label: "" },
];

const questions = [
  { id: 1, text: "You regularly make new friends.", trait: "Extraversion", direction: 1 },
  { id: 2, text: "Complex and novel ideas excite you more than simple and straightforward ones.", trait: "Openness", direction: 1 },
  // add more questions here...
];

function StartTest() {
  const [responses, setResponses] = useState({});

  const handleChange = (questionId, value) => {
    setResponses({ ...responses, [questionId]: parseInt(value) });
  };

  return (
    <div className="test-container">
      <h1>🧠 Personality Test</h1>

      {questions.map((q) => (
        <div key={q.id} className="question-block">
          <p className="question-text">{q.text}</p>

          <div className="likert-container">
            <span className="likert-label agree">Agree</span>
            <div className="likert-scale">
              {scaleOptions.map((option) => (
                <label key={option.value} className="likert-option">
                  <input
                    type="radio"
                    name={`q${q.id}`}
                    value={option.value}
                    checked={responses[q.id] === option.value}
                    onChange={(e) => handleChange(q.id, e.target.value)}
                  />
                  <span className="circle"></span>
                </label>
              ))}
            </div>
            <span className="likert-label disagree">Disagree</span>
          </div>
        </div>
      ))}
    </div>
  );
}

export default StartTest;
