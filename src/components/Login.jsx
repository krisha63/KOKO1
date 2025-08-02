

import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import './css/Login.css';

function Login() {
  const [isLogin, setIsLogin] = useState(true);
  const navigate = useNavigate();

  const toggleMode = () => setIsLogin(!isLogin);

  const handleGuestEntry = () => {
    // Replace with logic for guest access (e.g., auth bypass or default profile)
    console.log('Entering as guest');
    navigate('/dashboard'); // Redirect after guest login
  };

  return (
    <div className="login-container">
      <div className="login-box">
        <h2>{isLogin ? 'Welcome Back' : 'Create Account'}</h2>
        <p>{isLogin ? 'Log in to your MindMatrix portal' : 'Join the NeuroSelf community'}</p>

        <form>
          {!isLogin && <input type="text" placeholder="Full Name" required />}
          <input type="email" placeholder="Email" required />
          <input type="password" placeholder="Password" required />
          <button type="submit">{isLogin ? 'Log In' : 'Sign Up'}</button>
        </form>

        <div className="alt-login">
          <p>
            {isLogin ? "Don't have an account?" : 'Already have an account?'}{' '}
            <span onClick={toggleMode}>
              {isLogin ? 'Sign up' : 'Log in'}
            </span>
          </p>
        </div>

        {/* <button className="guest-button" onClick={handleGuestEntry}>
          Continue as Guest
        </button> */}

        {/* <div className="why-section">
          <h4>Why should I take this test?</h4>
          <p>
            NeuroSelf helps you understand your cognitive patterns, unlock personal insights,
            and track mental performance over time.
          </p>
        </div> */}
      </div>
    </div>
  );
}

export default Login;

