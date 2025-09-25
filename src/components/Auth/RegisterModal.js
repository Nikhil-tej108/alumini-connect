import React, { useState } from 'react';
import Button from '../Common/Button';
import Modal from '../Common/Modal';

const RegisterModal = ({ isOpen, onClose, onRegister, onShowLogin }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    role: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.id.replace('register-', '')]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    
    try {
      await onRegister(formData);
      onClose();
    } catch (error) {
      console.error('Registration failed:', error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create Your Account">
      <form onSubmit={handleSubmit}>
        <div className="form-group">
          <label className="form-label" htmlFor="register-name">Full Name</label>
          <input
            type="text"
            id="register-name"
            className="form-input"
            required
            placeholder="Enter your full name"
            value={formData.name}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="register-email">Email</label>
          <input
            type="email"
            id="register-email"
            className="form-input"
            required
            placeholder="Enter your email"
            value={formData.email}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="register-password">Password</label>
          <input
            type="password"
            id="register-password"
            className="form-input"
            required
            placeholder="Create a password"
            value={formData.password}
            onChange={handleChange}
          />
        </div>
        <div className="form-group">
          <label className="form-label" htmlFor="register-role">I am a...</label>
          <select
            id="register-role"
            className="form-input"
            required
            value={formData.role}
            onChange={handleChange}
          >
            <option value="">Select your role</option>
            <option value="student">Current Student</option>
            <option value="alumni">Alumni</option>
          </select>
        </div>
        <div className="form-group">
          <Button type="submit" disabled={loading} style={{ width: '100%' }}>
            {loading ? 'Creating Account...' : 'Create Account'}
          </Button>
        </div>
        <hr style={{ margin: 'var(--space-4) 0' }} />
        <Button variant="secondary" onClick={onShowLogin} style={{ width: '100%' }}>
          Already have an account? Sign In
        </Button>
      </form>
    </Modal>
  );
};

export default RegisterModal;