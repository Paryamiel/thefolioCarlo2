import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';

const ContactPage = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    try {
      await API.post('/contacts', formData);
      setSuccess('Message sent successfully! We will get back to you soon.');
      setFormData({ name: '', email: '', message: '' });
      setTimeout(() => navigate('/thank-you'), 2000);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to send message. Please try again.');
    }
  };

  return (
    <div>
      <section>
        <h2>Find Our Hub</h2>
        <div style={{ width: '100%', height: '350px', borderRadius: '8px', overflow: 'hidden', border: '2px solid var(--main-red)' }}>
          <iframe
            width="100%"
            height="100%"
            frameBorder="0"
            style={{ border: 0 }}
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d956.7913081129262!2d120.57008696962137!3d16.416432585451723!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2c4e962f51c5836b%3A0x98e33bd8ed970633!2sBigBoys%20Automotive%20Detailing!5e0!3m2!1sen!2sph!4v1773069362391!5m2!1sen!2sph"
            allowFullScreen
            title="BigBoys Location"
          />
        </div>
      </section>

      <section>
        <h2>Hire the Big Boys</h2>
        <p>Ready to showcase your build? The Big Boys offer specialized mobile photography packages tailored to the modern car owner. Our 'Rollers &amp; Motion' package captures your vehicle in its element—moving through scenic routes. For those looking for a clean, professional portfolio, our 'Static Spotlight' service provides high-resolution, edited images focusing on interior details, engine bays, and exterior profiles. We also offer 'Mobile Workshops' for small groups in the Baguio area who want to learn our specific editing workflow using Lightroom Mobile.</p>
      </section>

      <section>
        <h3>Request a Shoot</h3>
        {success && <div className="alert alert-success">{success}</div>}
        {error && <div className="alert alert-error">{error}</div>}
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              placeholder=" "
              required
              value={formData.name}
              onChange={handleChange}
            />
            <span className="error-msg">⚠️ Name is required.</span>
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
            <label>Message:</label>
            <textarea
              name="message"
              placeholder="Tell us about your shoot requirements..."
              required
              value={formData.message}
              onChange={handleChange}
              rows={5}
            />
            <span className="error-msg">⚠️ Message is required.</span>
          </div>
          <button type="submit" className="submit-btn">Request Shoot</button>
        </form>
      </section>
    </div>
  );
};

export default ContactPage;
