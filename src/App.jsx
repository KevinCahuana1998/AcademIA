import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import Login from './components/Login';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Materials from './components/Materials';
import Exams from './components/Exams';
import CreateExam from './components/CreateExam';
import './index.css';

function App() {
  const [user, setUser] = useState(null);

  const handleLogin = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    setUser(null);
  };

  return (
    <Router>
      <div className="app-container">
        {user && <Sidebar user={user} onLogout={handleLogout} />}
        <div className={`main-content ${user ? 'with-sidebar' : ''}`}>
          <Routes>
            <Route path="/login" element={!user ? <Login onLogin={handleLogin} /> : <Navigate to="/dashboard" />} />
            <Route path="/dashboard" element={user ? <Home /> : <Navigate to="/login" />} />
            <Route path="/dashboard/materials" element={user ? <Materials /> : <Navigate to="/login" />} />
            <Route path="/dashboard/exams" element={user ? <Exams user={user} /> : <Navigate to="/login" />} />
            <Route path="/dashboard/create-exam" element={user && user.role === 'admin' ? <CreateExam /> : <Navigate to="/dashboard" />} />
            <Route path="*" element={<Navigate to={user ? "/dashboard" : "/login"} />} />
          </Routes>
        </div>
      </div>
    </Router>
  );
}

export default App;
