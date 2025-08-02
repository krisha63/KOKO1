import React, { useState } from 'react';
import './css/Feedback.css'; 

const Feedback = () => {
  const [feedback, setFeedback] = useState({
    ease: 0,
    visual: 0,
    clarity: 'Yes',
    accuracy: 'Somewhat accurate',
    fun: 'Yes',
    comments: ''
  });

  const handleStarClick = (field, value) => {
    setFeedback({ ...feedback, [field]: value });
  };

  const renderStars = (field) => {
    return [...Array(5)].map((_, i) => (
      <span
        key={i + 1}
        className={`star ${feedback[field] >= i + 1 ? 'selected' : ''}`}
        onClick={() => handleStarClick(field, i + 1)}
      >
        ★
      </span>
    ));
  };

  const handleChange = (e) => {
    const { id, value } = e.target;
    setFeedback({ ...feedback, [id]: value });
  };

  const handleSubmit = () => {
    console.log("✅ User Feedback:", feedback);
    alert('Thank you for your feedback!');
  };

  return (
    <div className="feedback-wrapper">
      <div className="feedback-section">
        <h3>💬 We’d love your feedback!</h3>

        <div className="question">
          <label>1. How easy was it to use the app?</label>
          <div className="stars">{renderStars('ease')}</div>
        </div>

        <div className="question">
          <label>2. How visually appealing did you find the app?</label>
          <div className="stars">{renderStars('visual')}</div>
        </div>

        <div className="question">
          <label>3. Were the questions clear and easy to understand?</label>
          <select id="clarity" value={feedback.clarity} onChange={handleChange}>
            <option>Yes</option>
            <option>No</option>
            <option>Somewhat</option>
          </select>
        </div>

        <div className="question">
          <label>4. How accurate do you feel your result was?</label>
          <select id="accuracy" value={feedback.accuracy} onChange={handleChange}>
            <option>Not accurate</option>
            <option>Somewhat accurate</option>
            <option>Very accurate</option>
          </select>
        </div>

        <div className="question">
          <label>5. Was the test engaging and fun to complete?</label>
          <select id="fun" value={feedback.fun} onChange={handleChange}>
            <option>Yes</option>
            <option>No</option>
            <option>Could be better</option>
          </select>
        </div>

        <div className="question">
          <label>Additional Comments:</label>
          <textarea
            id="comments"
            rows="3"
            value={feedback.comments}
            onChange={handleChange}
            placeholder="Share your thoughts..."
          />
        </div>

        <button onClick={handleSubmit}>Submit Feedback</button>
      </div>
    </div>
  );
};

export default Feedback;
