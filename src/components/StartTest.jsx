import React from 'react';
import './css/StartTest.css';

function PersonalityChoice({ onSelect }) {
  return (
    <div className="start-test-container">
      <h2>Select Personality Test</h2>
      <button
        className="choice-button"
        onClick={() => onSelect('mbti')}
      >
        Myers-Briggs Type Indicator
      </button>
      <button
        className="choice-button"
        onClick={() => onSelect('bigfive')}
      >
        Big Five Model
      </button>
    </div>
  );
}

export default PersonalityChoice;
