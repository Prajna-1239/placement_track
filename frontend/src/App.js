import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, Link } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import HomePage from './components/HomePage';
import Login from './components/Login';
import Register from './components/Register';
import Dashboard from './components/Dashboard';
import DataEntry from './components/DataEntry';

const AppContent = () => {
  const { user, logout } = useAuth();

  // If user is logged in, show the main app
  if (user) {
    return (
      <div style={styles.app}>
        <nav style={styles.navbar}>
          <div style={styles.navBrand}>
            <h2 style={styles.navTitle}>🎯 College Placement Tracker</h2>
          </div>
          <div style={styles.navLinks}>
            <Link to="/dashboard" style={styles.navLink}>Dashboard</Link>
            <Link to="/add-data" style={styles.navLink}>Add Data</Link>
            <span style={styles.userWelcome}>Welcome, {user.name}</span>
            <button onClick={logout} style={styles.logoutBtn}>Logout</button>
          </div>
        </nav>

        <main style={styles.mainContent}>
          <Routes>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route 
              path="/add-data" 
              element={<DataEntry onDataAdded={() => window.location.reload()} />} 
            />
            <Route path="*" element={<Navigate to="/dashboard" />} />
          </Routes>
        </main>
      </div>
    );
  }

  // If user is not logged in, show homepage or auth pages
  return (
    <div style={styles.app}>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route 
          path="/login" 
          element={<Login onToggleMode={() => window.location.href = '/register'} />} 
        />
        <Route 
          path="/register" 
          element={<Register onToggleMode={() => window.location.href = '/login'} />} 
        />
        <Route path="*" element={<Navigate to="/" />} />
      </Routes>
    </div>
  );
};

// Styles
const styles = {
  app: {
    minHeight: '100vh'
  },
  navbar: {
    background: 'rgba(255, 255, 255, 0.95)',
    backdropFilter: 'blur(10px)',
    padding: '1rem 2rem',
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    boxShadow: '0 2px 20px rgba(0,0,0,0.1)',
    position: 'sticky',
    top: 0,
    zIndex: 1000
  },
  navBrand: {
    display: 'flex',
    alignItems: 'center'
  },
  navTitle: {
    color: '#333',
    fontSize: '1.5rem',
    fontWeight: 'bold',
    margin: 0
  },
  navLinks: {
    display: 'flex',
    alignItems: 'center',
    gap: '2rem'
  },
  navLink: {
    color: '#333',
    textDecoration: 'none',
    fontWeight: '500',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    transition: 'all 0.3s ease'
  },
  userWelcome: {
    color: '#666',
    fontWeight: '500'
  },
  logoutBtn: {
    background: 'linear-gradient(135deg, #ff6b6b, #ee5a24)',
    color: 'white',
    border: 'none',
    padding: '0.5rem 1rem',
    borderRadius: '5px',
    cursor: 'pointer',
    fontWeight: '500',
    transition: 'transform 0.2s ease'
  },
  mainContent: {
    padding: '2rem',
    minHeight: 'calc(100vh - 80px)'
  }
};

function App() {
  return (
    <AuthProvider>
      <Router>
        <AppContent />
      </Router>
    </AuthProvider>
  );
}

export default App;