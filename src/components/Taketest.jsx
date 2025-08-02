import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './css/Take Test.css';

const questions = [
  { q: "Do you enjoy being around people?", type: "E" },
  { q: "Do you focus on details rather than big ideas?", type: "S" },
  { q: "Do you make decisions with logic rather than feelings?", type: "T" },
  { q: "Do you prefer plans over spontaneity?", type: "J" },
];

const results = {
  INFJ: {
    name: "Guardian",
    img: "infj.png",
    career: "Suggested Careers: Counselor, Psychologist, Teacher",
    growth: "Personal Growth: Practice setting boundaries and assertiveness."
  },
  ENTP: {
    name: "Challenger",
    img: "entp.png",
    career: "Suggested Careers: Entrepreneur, Inventor, Lawyer",
    growth: "Personal Growth: Work on following through with plans."
  },
  // Add more types here as needed
};

function Taketest() {
  const [scores, setScores] = useState({ E: 0, I: 0, S: 0, N: 0, T: 0, F: 0, J: 0, P: 0 });
  const [current, setCurrent] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const [mbti, setMbti] = useState('');
  const navigate = useNavigate();

  const handleAnswer = (type, value) => {
    setScores(prev => {
      const updated = { ...prev, [type]: prev[type] + value };
      if (type === "E") updated.I -= value;
      if (type === "S") updated.N -= value;
      if (type === "T") updated.F -= value;
      if (type === "J") updated.P -= value;
      return updated;
    });
    setCurrent(prev => prev + 1);
  };

  const calculateMBTI = () => {
    let mbtiType = '';
    mbtiType += scores.E >= scores.I ? 'E' : 'I';
    mbtiType += scores.S >= scores.N ? 'S' : 'N';
    mbtiType += scores.T >= scores.F ? 'T' : 'F';
    mbtiType += scores.J >= scores.P ? 'J' : 'P';
    setMbti(mbtiType);
    setShowResult(true);
  };

  return (
    <div className="mbti-container">
      <h1>MBTI Personality Test</h1>

      {!showResult && current < questions.length && (
        <div className="question-section">
          <p className="question-text">{questions[current].q}</p>
          <div className="button-group">
            <button onClick={() => handleAnswer(questions[current].type, 1)}>Yes</button>
            <button onClick={() => handleAnswer(questions[current].type, -1)}>No</button>
          </div>
        </div>
      )}

      {!showResult && current === questions.length && (
        <button className="result-btn" onClick={calculateMBTI}>See Result</button>
      )}

      {showResult && (
        <div className="result">
          <h2>{mbti} - {results[mbti]?.name || 'Unknown'}</h2>
          <img src={results[mbti]?.img || ''} alt={mbti} />
          <button
            className="view-more-btn"
            onClick={() => navigate(`/results/${mbti}`)}
          >
            View More
          </button>
        </div>
      )}
    </div>
  );
}

export default Taketest;
