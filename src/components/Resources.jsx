import React from "react";
import "./css/Resources.css";

function Resources() {
  return (
    <div className="resources-page">
      <header className="resources-hero">
        <h1>📚 Personality & AI Resources</h1>
        <p>Explore curated articles, tools, and guides to deepen your understanding of psychology, personality types, and AI-powered self-growth.</p>
      </header>

      <section className="resources-list">
        <div className="resource-card">
          <h3>🧠 Big Five Personality Theory</h3>
          <p>A foundational model in psychology that defines five core traits. Learn how we use it in our AI predictions.</p>
          <a href="https://www.simplypsychology.org/big-five-personality.html" target="_blank" rel="noopener noreferrer">
            Read More →
          </a>
        </div>

        <div className="resource-card">
          <h3>🤖 How AI Understands You</h3>
          <p>Understand the basics of how machine learning models analyze and interpret personality data.</p>
          <a href="https://www.ibm.com/topics/machine-learning" target="_blank" rel="noopener noreferrer">
            Learn About AI →
          </a>
        </div>

        <div className="resource-card">
          <h3>📊 Personality Test Frameworks</h3>
          <p>An overview of MBTI, Big Five, and Enneagram models and how they relate to our test engine.</p>
          <a href="https://www.verywellmind.com/the-big-five-personality-dimensions-2795422" target="_blank" rel="noopener noreferrer">
            Compare Frameworks →
          </a>
        </div>

        <div className="resource-card">
          <h3>📘 Books on Personality</h3>
          <p>Discover recommended books on personal growth and personality psychology.</p>
          <a href="https://www.goodreads.com/shelf/show/personality-psychology" target="_blank" rel="noopener noreferrer">
            Browse Book List →
          </a>
        </div>

        <div className="resource-card">
          <h3>🌐 Join the Community</h3>
          <p>Connect with others, join discussions, and find shared insights based on your type.</p>
          <a href="/community">
            Go to Community →
          </a>
        </div>
      </section>

      <footer className="footer">
        <p>© 2025 NeuroSelf. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default Resources;
