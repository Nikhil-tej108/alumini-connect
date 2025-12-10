import React, { useState, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Header from './components/Header/Header';
import Home from './components/Pages/Home';
import Directory from './components/Pages/Directory';
import Events from './components/Pages/Events';
import Dashboard from './components/Pages/Dashboard';
import Resources from './components/Pages/Resources';
import LoginModal from './components/Auth/LoginModal';
import RegisterModal from './components/Auth/RegisterModal';
import Toast from './components/Common/Toast';
import { appState } from './services/appState';
import './App.css';

function App() {
  const [currentUser, setCurrentUser] = useState(null);
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [showRegisterModal, setShowRegisterModal] = useState(false);
  const [toast, setToast] = useState(null);

  useEffect(() => {
    setCurrentUser(appState.currentUser);
  }, []);

  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  const handleLogin = async (email, password) => {
    try {
      const user = await appState.login(email, password);
      if (user) {
        setCurrentUser(user);
        showToast(`Welcome back, ${user.name}!`, 'success');
        return true;
      } else {
        showToast('Invalid email or password', 'error');
        return false;
      }
    } catch (error) {
      showToast('Login failed', 'error');
      return false;
    }
  };

  const handleRegister = async (userData) => {
    try {
      const newUser = await appState.register(userData);
      setCurrentUser(newUser);
      showToast(`Account created! Welcome, ${newUser.name}!`, 'success');
      return true;
    } catch (error) {
      showToast(error.message, 'error');
      return false;
    }
  };

  const handleLogout = () => {
    appState.logout();
    setCurrentUser(null);
    showToast('You have been signed out', 'info');
  };

  return (
    <Router>
      <div className="App">
        <Header 
          currentUser={currentUser} 
          onLogin={() => setShowLoginModal(true)}
          onLogout={handleLogout}
        />
        
        <main>
          <Routes>
            <Route path="/" element={
              <Home 
                currentUser={currentUser} 
                onShowLogin={() => setShowLoginModal(true)}
              />
            } />
            <Route path="/directory" element={<Directory />} />
            <Route path="/events" element={<Events currentUser={currentUser} />} />
            <Route path="/dashboard" element={
              <Dashboard 
                currentUser={currentUser} 
                onShowLogin={() => setShowLoginModal(true)}
              />
            } />
            <Route path="/resources" element={<Resources />} />
          </Routes>
        </main>

        <LoginModal
          isOpen={showLoginModal}
          onClose={() => setShowLoginModal(false)}
          onLogin={handleLogin}
          onShowRegister={() => {
            setShowLoginModal(false);
            setShowRegisterModal(true);
          }}
        />

        <RegisterModal
          isOpen={showRegisterModal}
          onClose={() => setShowRegisterModal(false)}
          onRegister={handleRegister}
          onShowLogin={() => {
            setShowRegisterModal(false);
            setShowLoginModal(true);
          }}
        />

        {toast && (
          <div className="toast-container">
            <Toast
              message={toast.message}
              type={toast.type}
              onClose={() => setToast(null)}
            />
          </div>
        )}
      </div>
    </Router>
  );
}

export default App;