// ResultCareer.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mbtiInfo } from "./mbtiData";
import "./Result.css";

function ResultCareer() {
  const { mbtiType } = useParams();
  const navigate = useNavigate();
  const info = mbtiInfo[mbtiType.toUpperCase()];

  if (!info) return <p>Invalid MBTI type.</p>;

  return (
    <div className="container">
      <h1>💼 Careers for {mbtiType}</h1>
      <ul className="careers">
        {info.careers.map((career, i) => (
          <li key={i}>🎯 {career}</li>
        ))}
      </ul>
      <button onClick={() => navigate(`/results/${mbtiType}/growth`)}>➡️ See Personal Growth</button>
    </div>
  );
}

export default ResultCareer;
