// ResultGrowth.js
import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { mbtiInfo } from "./mbtiData";
import "./Result.css";

function ResultGrowth() {
  const { mbtiType } = useParams();
  const navigate = useNavigate();
  const info = mbtiInfo[mbtiType.toUpperCase()];

  if (!info) return <p>Invalid MBTI type.</p>;

  return (
    <div className="container">
      <h1>🌱 Personal Growth for {mbtiType}</h1>
      <p className="growth" style={{ whiteSpace: "pre-line" }}>
        {info.personalGrowth}
      </p>
      <button onClick={() => navigate(`/results/${mbtiType}/career`)}>⬅️ Back to Careers</button>
    </div>
  );
}

export default ResultGrowth;
