import React, { useState, useEffect } from 'react';
import Login from './components/Login.jsx';
import Register from './components/Register.jsx';
import Dashboard from './components/Dashboard.jsx';

function App() {
  const [user, setUser] = useState(null);
  const [activeView, setActiveView] = useState('login');
  const [loading, setLoading] = useState(true);

  // Auto-login check on boot
  useEffect(() => {
    const checkAuthStatus = async () => {
      const token = localStorage.getItem('token');
      if (!token) {
        setLoading(false);
        return;
      }

      try {
        const response = await fetch('http://localhost:5000/api/auth/me', {
          headers: {
            'Authorization': `Bearer ${token}`,
          },
        });

        const data = await response.json();

        if (response.ok) {
          setUser(data.data);
        } else {
          // Token expired or invalid
          localStorage.removeItem('token');
        }
      } catch (err) {
        console.error('Auto-login check failed', err);
      } finally {
        setLoading(false);
      }
    };

    checkAuthStatus();
  }, []);

  const handleAuthSuccess = (userData) => {
    setUser(userData);
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    setUser(null);
    setActiveView('login');
  };

  if (loading) {
    return (
      <div style={styles.loadingContainer}>
        <div style={styles.spinner}></div>
        <p style={styles.loadingText}>Initializing workspace...</p>
      </div>
    );
  }

  return (
    <div style={styles.app}>
      {user ? (
        <Dashboard user={user} onLogout={handleLogout} />
      ) : activeView === 'login' ? (
        <Login
          onAuthSuccess={handleAuthSuccess}
          onToggleRegister={() => setActiveView('register')}
        />
      ) : (
        <Register
          onAuthSuccess={handleAuthSuccess}
          onToggleLogin={() => setActiveView('login')}
        />
      )}
    </div>
  );
}

const styles = {
  app: {
    minHeight: '100vh',
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    backgroundColor: 'var(--bg-color)',
  },
  loadingContainer: {
    display: 'flex',
    flexDirection: 'column',
    justifyContent: 'center',
    alignItems: 'center',
    minHeight: '100vh',
    backgroundColor: 'var(--bg-color)',
  },
  loadingText: {
    fontFamily: 'Outfit, sans-serif',
    fontSize: '16px',
    fontWeight: '600',
    color: 'var(--primary-color)',
    marginTop: '16px',
    letterSpacing: '0.5px',
  },
  spinner: {
    width: '40px',
    height: '40px',
    border: '3px solid var(--border-color)',
    borderTop: '3px solid var(--primary-color)',
    borderRadius: '50%',
    animation: 'spin 1s linear infinite',
  },
};

export default App;
