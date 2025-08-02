// src/pages/ResultDetails.jsx
import React from 'react';
import { useParams } from 'react-router-dom';
import './css/Result.css';

const resultData = {
  INFJ: {
    name: "Guardian",
    career: "Counselor, Psychologist, Social Worker",
    growth: "Learn to express needs clearly, practice decision-making.",
    description: "INFJs are intuitive, idealistic, and empathetic. They often seek meaning and purpose in work and relationships.",
  },
  ENTP: {
    name: "Challenger",
    career: "Entrepreneur, Inventor, Lawyer",
    growth: "Focus on execution, stay grounded, listen actively.",
    description: "ENTPs are creative, energetic, and outspoken. They love solving problems and inspiring others.",
  },
  // Add more types...
};

function Result() {
  const { type } = useParams();
  const profile = resultData[type];

  if (!profile) return <h2>Profile not found.</h2>;

  return (
    <div className="result-details-container">
      <h1>{type} - {profile.name}</h1>
      <p className="description">{profile.description}</p>

      <div className="section">
        <h2>Suggested Career Paths</h2>
        <p>{profile.career}</p>
      </div>

      <div className="section">
        <h2>Personal Growth Tips</h2>
        <p>{profile.growth}</p>
      </div>
    </div>
  );
}

export default Result;
