import React from "react";
import "./css/About.css";

function About() {
  return (
    <div className="about-container">
      <header className="about-header">
        <h1>About MindMatrix</h1>
        {/* <p>
          MindMatrix empowers individuals to understand themselves better, set
          meaningful goals, and track their growth journey through AI-driven
          insights.
        </p> */}
        <div className="underline"></div>
      </header>

      <section className="about-features">
        <div className="feature-card">
          <h3>AI-Powered Insights</h3>
          <p>
            Our advanced AI analyzes your responses to uncover deep personality
            traits and actionable recommendations.
          </p>
        </div>
        <div className="feature-card">
          <h3>Personalized Growth Plans</h3>
          <p>
            Create tailored growth strategies based on your unique personality
            profile and track them in real time.
          </p>
        </div>
        <div className="feature-card">
          <h3>Career & Compatibility</h3>
          <p>
            Explore compatible career paths and understand relationship
            dynamics, improving both work and personal connections.
          </p>
        </div>
        <div className="feature-card">
          <h3>Interactive Analytics</h3>
          <p>
            Visual dashboards and progress trackers help you see your growth
            clearly and plan your next steps.
          </p>
        </div>
        <div className="feature-card">
          <h3>Motivational Milestones</h3>
          <p>
            Celebrate achievements with milestone tracking and shareable
            progress updates to stay motivated.
          </p>
        </div>
        <div className="feature-card">
          <h3>Global Community</h3>
          <p>
            Join like-minded individuals worldwide to share experiences, learn,
            and grow together in a supportive ecosystem.
          </p>
        </div>
      </section>
    </div>
  );
}

export default About;
