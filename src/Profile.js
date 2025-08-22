// Profile.js
import React from 'react';
import { useNavigate } from 'react-router-dom';
import './Card.css';

function Profile({ user, logoutUser }) {
  const navigate = useNavigate();

  if (!user) {
    navigate('/');
    return null;
  }

  const handleLogout = () => {
    logoutUser();
    navigate('/');
  };

  return (
    <div className="card-container">
      <h2 className="profile-heading">Account Settings</h2>
      <div className="profile-header">
        <div className="profile-avatar-container">
          {/* Avatar */}
          <div className="profile-avatar"></div>
          {/* Camera icon */}
          <div className="profile-camera">
            <svg width="16" height="16" viewBox="0 0 21 21" fill="none">
              <circle cx="10.5" cy="11.8333" r="2.667" stroke="#fff" strokeWidth="1.2"/>
              <rect x="4" y="8" width="13" height="7" rx="1.5" stroke="#fff" strokeWidth="1.2"/>
            </svg>
          </div>
        </div>
        <div>
          <div className="profile-username">{user.name}</div>
          <div className="profile-email">{user.email}</div>
        </div>
      </div>
      <p className="profile-description">
        Lorem Ipsum Dolor Sit Amet, Consetetur Sadipscing Elitr, Sed Diam Nonumy Eirmod Tempor Invidunt Ut Labore Et Dolore Magna Aliquam Erat, Sed Diam
      </p>
      <button className="btn btn-light" onClick={handleLogout}>Logout</button>
    </div>
  );
}

export default Profile;
