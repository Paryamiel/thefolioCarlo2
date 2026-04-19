import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const RegisterPage = () => {
  const { register } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    dob: '',
    email: '',
    password: '',
    confirmPassword: '',
  });
  const [error, setError] = useState('');

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (formData.password !== formData.confirmPassword) {
      setError('Passwords do not match');
      return;
    }

    if (formData.password.length < 6) {
      setError('Password must be at least 6 characters');
      return;
    }

    if (!formData.dob) {
      setError('Date of Birth is required');
      return;
    }

    try {
      await register(formData.username || formData.name, formData.email, formData.password);
      navigate('/thank-you');
    } catch (err) {
      setError(err.response?.data?.message || 'Registration failed. Please try again.');
    }
  };

  return (
    <div>
      <section style={{ textAlign: 'center' }}>
        <h2>iPhone Masterclass Sign-up</h2>
        <p>Register for weekly tips and car photography gear guides.</p>
        <p style={{ marginTop: '10px', color: '#777' }}>Join the Big Boys Crew today to unlock exclusive access to our mobile photography vault. Members receive a monthly digital zine featuring 'Behind the Lens' breakdowns of our favorite shots. You will also get early-bird notifications for our local pop-up meetups and 'Edit-With-Me' live streams.</p>
      </section>

      <section>
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Full Name:</label>
            <input
              type="text"
              name="name"
              placeholder=" "
              required
              value={formData.name}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Full Name is required.</span>
          </div>
          <div className="form-group">
            <label>Username:</label>
            <input
              type="text"
              name="username"
              placeholder=" "
              required
              value={formData.username}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Username is required.</span>
          </div>
          <div className="form-group">
            <label>Date of Birth:</label>
            <input
              type="date"
              name="dob"
              required
              value={formData.dob}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Date is required.</span>
          </div>
          <div className="form-group">
            <label>Email:</label>
            <input
              type="email"
              name="email"
              placeholder=" "
              required
              value={formData.email}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Valid email is required.</span>
          </div>
          <div className="form-group">
            <label>Password:</label>
            <input
              type="password"
              name="password"
              placeholder=" "
              required
              minLength={6}
              value={formData.password}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Password must be at least 6 characters.</span>
          </div>
          <div className="form-group">
            <label>Confirm Password:</label>
            <input
              type="password"
              name="confirmPassword"
              placeholder=" "
              required
              minLength={6}
              value={formData.confirmPassword}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Passwords must match.</span>
          </div>
          <button type="submit" className="submit-btn">Join the Crew</button>
        </form>
        <p style={{ textAlign: 'center', marginTop: '15px' }}>
          Already have an account? <Link to="/login">Login here</Link>
        </p>
      </section>
    </div>
  );
};

export default RegisterPage;
