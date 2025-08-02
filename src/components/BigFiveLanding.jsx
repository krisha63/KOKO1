import React from "react";
import "./css/BigFiveLanding.css";

export default function BigFiveLanding({ onStart }) {
  return (
    <div className="bigfive-container">
      <div className="bigfive-card">
        <h1 className="bigfive-title">Big Five Personality Test</h1>
        <p className="bigfive-subtitle">
          Discover your personality across the five major dimensions: Openness,
          Conscientiousness, Extraversion, Agreeableness, and Neuroticism.
        </p>

        <div className="traits-grid">
          <button className="trait-box openness" onClick={() => onStart("Openness")}>
            <span className="emoji">🧠</span>
            <strong>Openness</strong>
            <p>Creativity & curiosity</p>
          </button>

          <button className="trait-box conscientiousness" onClick={() => onStart("Conscientiousness")}>
            <span className="emoji">📊</span>
            <strong>Conscientiousness</strong>
            <p>Organization & discipline</p>
          </button>

          <button className="trait-box extraversion" onClick={() => onStart("Extraversion")}>
            <span className="emoji">🧍‍♂️</span>
            <strong>Extraversion</strong>
            <p>Social energy & assertiveness</p>
          </button>

          <button className="trait-box agreeableness" onClick={() => onStart("Agreeableness")}>
            <span className="emoji">❤️</span>
            <strong>Agreeableness</strong>
            <p>Cooperation & trust</p>
          </button>

          <button className="trait-box neuroticism" onClick={() => onStart("Neuroticism")}>
            <span className="emoji">⚡</span>
            <strong>Neuroticism</strong>
            <p>Emotional stability</p>
          </button>
        </div>

        <p className="test-info">
          This test contains 40 questions and takes about 5–10 minutes to
          complete.
        </p>

        <button className="start-btn" onClick={() => onStart("All")}>
          Start Full Test
        </button>
      </div>
    </div>
  );
}
