import React, { useState } from 'react';
import Button from '../Common/Button';
import Modal from '../Common/Modal';

const LoginModal = ({ isOpen, onClose, onLogin, onShowRegister }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onLogin(email, password);
      onClose();
    } catch (error) {
      console.error('Login failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Sign In to AlumniConnect">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="login-email">Email</label>
          <input
            type="email"
            id="login-email"
            className="form-input"
            required
            placeholder="Enter your email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="login-password">Password</label>
          <input
            type="password"
            id="login-password"
            className="form-input"
            required
            placeholder="Enter your password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <div className="form-group">
          <Button type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Signing In...' : 'Sign In'}
          </Button>
        </div>
        <hr style={{ margin: 'var(--space-4) 0' }} />
        <Button variant="secondary" onClick={onShowRegister} style={{ width: '100%' }}>
          Create New Account
        </Button>
        <div style={{ 
          marginTop: 'var(--space-4)', 
          padding: 'var(--space-3)', 
          background: 'var(--neutral-50)', 
          borderRadius: '0.5rem', 
          fontSize: 'var(--text-sm)' 
        }}>
          <strong>Demo Accounts:</strong><br />
          <small>Admin: admin@university.edu / admin123</small><br />
          <small>Alumni: sarah@example.com / password123</small>
        </div>
      </form>
    </Modal>
  );
};

export default LoginModal;