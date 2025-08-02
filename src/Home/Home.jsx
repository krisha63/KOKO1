import React from 'react';
import { Link } from 'react-router-dom';
import './Home.css';

function Home() {
  return (
    <div className="home">
     <section className="hero">
        <h1>Discover Your True Self</h1>
        <p>
         "Unlock the secrets of your personality with our advanced assessment. Get personalized insights, career recommendations, and relationship compatibility analysis."
        </p>
        <Link to="/about" className="btn start-btn">
          View More →
        </Link>
      </section>

      <section className="features">
        <div className="feature-card">
          <div className="icon"></div>
          <h3>Cognitive Analysis</h3>
          <p>
            Advanced algorithms analyze your responses to provide deep personality insights.
          </p>
        </div>
        <div className="feature-card">
          <div className="icon"></div>
          <h3>Career Matching</h3>
          <p>
            Get personalized career recommendations based on your personality type.
          </p>
        </div>
        <div className="feature-card">
          <h3>Personal Growth</h3>
          <p>
            Understand your compatibility with others and improve relationships.
          </p> 
        </div>

        

          
    
    

      </section>
    </div>
  );
}

export default Home;
