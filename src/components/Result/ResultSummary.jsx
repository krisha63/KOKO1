// ResultSummary.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import "./Result.css";

function ResultSummary() {
  const { mbtiType } = useParams();
  const navigate = useNavigate();

  return (
    <div className="container">
      <h1>🎉 Your MBTI Type: {mbtiType}</h1>
      <p>Choose what you'd like to explore:</p>
      <div style={{ display: "flex", gap: "1rem" }}>
        <button onClick={() => navigate(`/results/${mbtiType}/career`)}>💼 Career Suggestions</button>
        <button onClick={() => navigate(`/results/${mbtiType}/growth`)}>🌱 Personal Growth</button>
      </div>
    </div>
  );
}

export default ResultSummary;
