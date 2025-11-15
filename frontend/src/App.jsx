import { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import io from 'socket.io-client';
import Login from './pages/Login';
import Register from './pages/Register';
import CustomerDashboard from './pages/CustomerDashboard';
import OfficerDashboard from './pages/OfficerDashboard';
import './App.css';

function App() {
  const [user, setUser] = useState(null);
  const [socket, setSocket] = useState(null);

  useEffect(() => {
    const userData = localStorage.getItem('user');
    if (userData) setUser(JSON.parse(userData));
  }, []);

  useEffect(() => {
    const newSocket = io('http://localhost:5000');
    setSocket(newSocket);
    return () => newSocket.close();
  }, []);

  const handleLogin = (userData) => {
    setUser(userData);
    localStorage.setItem('user', JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('user');
  };

  return (
    <Router>
      <Routes>
        <Route path="/login" element={user ? <Navigate to="/" /> : <Login onLogin={handleLogin} />} />
        <Route path="/register" element={user ? <Navigate to="/" /> : <Register onLogin={handleLogin} />} />
        <Route path="/dashboard/customer" element={user?.role === 'customer' && socket ? <CustomerDashboard user={user} socket={socket} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/dashboard/officer" element={user?.role === 'officer' && socket ? <OfficerDashboard user={user} socket={socket} onLogout={handleLogout} /> : <Navigate to="/login" />} />
        <Route path="/" element={user ? (user.role === 'customer' ? <Navigate to="/dashboard/customer" /> : <Navigate to="/dashboard/officer" />) : <Navigate to="/login" />} />
      </Routes>
    </Router>
  );
}

export default App;
