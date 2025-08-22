// Signup.js
import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

function Signup({ registerUser }) {
  const navigate = useNavigate();
  const [form, setForm] = useState({
    name: '',
    phone: '',
    email: '',
    password: '',
    company: '',
    agency: 'yes'
  });
  const [errors, setErrors] = useState({});

  const validate = () => {
    const errs = {};
    if (!form.name.trim()) errs.name = 'Full Name is required';
    if (!form.phone.trim()) errs.phone = 'Phone number is required';
    else if (!/^\d{10,15}$/.test(form.phone)) errs.phone = 'Phone must be digits 10-15 long';
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Invalid email format';
    if (!form.password.trim()) errs.password = 'Password is required';
    if (!form.company.trim()) errs.company = 'Company name is required';
    if (!['yes', 'no'].includes(form.agency)) errs.agency = 'Please select if you are an agency';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      registerUser(form);
      navigate('/profile');
    }
  };

  return (
    <div className="card-container">
      <h2 className="welcome-text" style={{ fontSize: 28, lineHeight: '36px', marginBottom: 24, color: '#1D2226', fontWeight: '500' }}>
        Create your PopX account
      </h2>
      <form onSubmit={handleSubmit} noValidate>
        <label className="signup-label" htmlFor="name">Full Name</label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={handleChange}
          placeholder="Enter user name"
          required
        />
        {errors.name && <small className="error">{errors.name}</small>}

        <label className="signup-label" htmlFor="phone">Phone number</label>
        <input
          id="phone"
          name="phone"
          value={form.phone}
          onChange={handleChange}
          placeholder="Enter phone number"
          required
        />
        {errors.phone && <small className="error">{errors.phone}</small>}

        <label className="signup-label" htmlFor="email">Email address</label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={handleChange}
          placeholder="Enter email"
          required
        />
        {errors.email && <small className="error">{errors.email}</small>}

        <label className="signup-label" htmlFor="password">Password</label>
        <input
          id="password"
          name="password"
          type="password"
          value={form.password}
          onChange={handleChange}
          placeholder="Enter password"
          required
        />
        {errors.password && <small className="error">{errors.password}</small>}

        <label className="signup-label" htmlFor="company">Company name</label>
        <input
          id="company"
          name="company"
          value={form.company}
          onChange={handleChange}
          placeholder="Company name"
          required
        />
        {errors.company && <small className="error">{errors.company}</small>}

        <div style={{ marginTop: '12px', marginBottom: '12px' }}>
          <span className="agency-label">Are you an Agency?</span>
          <div className="radio-group">
            <label className="radio-label">
              <input
                type="radio"
                name="agency"
                value="yes"
                checked={form.agency === 'yes'}
                onChange={handleChange}
              />{' '}
              Yes
            </label>
            <label className="radio-label" style={{ marginLeft: '16px' }}>
              <input
                type="radio"
                name="agency"
                value="no"
                checked={form.agency === 'no'}
                onChange={handleChange}
              />{' '}
              No
            </label>
          </div>
          {errors.agency && <small className="error">{errors.agency}</small>}
        </div>

        <button className="btn" type="submit">Create Account</button>
      </form>
    </div>
  );
}

export default Signup;
