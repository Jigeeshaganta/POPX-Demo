// Login.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

function Login({ loginUser }) {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const handleLogin = (e) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setError('Email and Password required');
      return;
    }
    if (loginUser(email, password)) {
      navigate('/profile');
    } else {
      setError('Invalid email or password');
    }
  };

  return (
    <div className="card-container">
      <h2 className="signin-heading">Signin to your PopX account</h2>
      <p className="signin-subtext">
        Lorem ipsum dolor sit amet, consectetur adipiscing elit.
      </p>
      <form onSubmit={handleLogin}>
        <label htmlFor="email">Email Address</label>
        <input
          id="email"
          type="email"
          placeholder="Enter email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
        <label htmlFor="password">Password</label>
        <input
          id="password"
          type="password"
          placeholder="Enter password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
        />
        {error && <small className="error">{error}</small>}
        <button className="btn" type="submit">Login</button>
      </form>
    </div>
  );
}

export default Login;
