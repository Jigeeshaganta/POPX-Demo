import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Landing from './Landing';
import Login from './Login';
import Signup from './Signup';
import Profile from './Profile';

function App() {
  // Store registered users (in-memory)
  const [users, setUsers] = useState([]);
  // Store current logged-in user email
  const [currentUser, setCurrentUser] = useState(null);

  const registerUser = (user) => {
    setUsers(prev => [...prev, user]);
    setCurrentUser(user.email);
  };

  const loginUser = (email, password) => {
    const user = users.find(u => u.email === email && u.password === password);
    if (user) {
      setCurrentUser(user.email);
      return true;
    }
    return false;
  };

  const logoutUser = () => {
    setCurrentUser(null);
  };

  const getCurrentUser = () => {
    return users.find(u => u.email === currentUser);
  };

  return (
    <Router>
      <Routes>
        <Route path="/" element={<Landing />} />
        <Route path="/login" element={<Login loginUser={loginUser} />} />
        <Route path="/signup" element={<Signup registerUser={registerUser} />} />
        <Route path="/profile" element={<Profile user={getCurrentUser()} logoutUser={logoutUser} />} />
      </Routes>
    </Router>
  );
}

export default App;
