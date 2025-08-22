import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

function Landing() {
  const navigate = useNavigate();

  return (
    <div className="landing-container">
      <div>
        <h1 className="welcome-text">Welcome to PopX</h1>
        <p className="subtext">Lorem ipsum dolor sit amet, consectetur adipiscing elit.</p>
      </div>
      <button className="button-primary" onClick={() => navigate('/signup')}>Create Account</button>
      <button className="login-text" onClick={() => navigate('/login')}>Already Registered? Login</button>
    </div>
  );
}

export default Landing;
