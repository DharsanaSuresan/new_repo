
import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { auth } from './firebase';
import { onAuthStateChanged } from 'firebase/auth';
import Layout from './components/layout/Layout';
import SignUp from './components/auth/SignUp';
import Login from './components/auth/Login';
import Dashboard from './components/dashboard/Dashboard';
import Settings from './components/settings/Settings';
import Bill from './components/bill/Bill';
import Appliances from './components/appliances/Appliances';
import UsageChart from './components/usage/UsageChart';
import './App.css';
import './components/layout/Layout.css';

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showLogin, setShowLogin] = useState(true);
  const [theme, setTheme] = useState('light');

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (user) => {
      setUser(user);
      setLoading(false);
    });

    const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
    setTheme(currentTheme);

    return () => unsubscribe();
  }, []);

  const toggleTheme = () => {
    const newTheme = theme === 'light' ? 'dark' : 'light';
    setTheme(newTheme);
    document.documentElement.setAttribute('data-theme', newTheme);
  };

  if (loading) {
    return <div>Loading...</div>;
  }

  return (
    <Router>
      <div className="App">
        {user ? (
          <Layout theme={theme} toggleTheme={toggleTheme}>
            <Routes>
              <Route path="/" element={<Dashboard />} />
              <Route path="/appliances" element={<Appliances />} />
              <Route path="/usage" element={<UsageChart />} />
              <Route path="/settings" element={<Settings />} />
              <Route path="/bill" element={<Bill />} />
            </Routes>
          </Layout>
        ) : (
          <div className="card auth-card">
            <div className="auth-toggle-buttons">
              <button
                className={showLogin ? 'active' : ''}
                onClick={() => setShowLogin(true)}
              >
                Login
              </button>
              <button
                className={!showLogin ? 'active' : ''}
                onClick={() => setShowLogin(false)}
              >
                Sign Up
              </button>
            </div>

            <hr style={{ marginBottom: "15px" }}/>

            {showLogin ? <Login /> : <SignUp />}
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;
