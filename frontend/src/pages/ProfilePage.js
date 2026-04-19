import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import API from '../api/axios';
import { useAuth } from '../context/AuthContext';

const ProfilePage = () => {
  const { user, updateUser } = useAuth();
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', bio: '' });
  const [profilePic, setProfilePic] = useState(null);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!user) {
      navigate('/login');
      return;
    }
    setFormData({ name: user.name || '', bio: user.bio || '' });
  }, [user, navigate]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    try {
      const formDataObj = new FormData();
      if (formData.name) formDataObj.append('name', formData.name);
      if (formData.bio !== undefined) formDataObj.append('bio', formData.bio);
      if (profilePic) formDataObj.append('profilePic', profilePic);

      const res = await API.put('/user/profile', formDataObj, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });

      updateUser(res.data);
      setSuccess('Profile updated successfully!');
      setProfilePic(null);
    } catch (err) {
      setError(err.response?.data?.message || 'Failed to update profile');
    }
  };

  if (!user) return null;

  return (
    <div className="profile-section">
      <h2>My Profile</h2>

      {success && <div className="alert alert-success">{success}</div>}
      {error && <div className="alert alert-error">{error}</div>}

      <div className="profile-header">
        {user.profilePic ? (
          <img src={user.profilePic} alt="Profile" />
        ) : (
          <div style={{
            width: '100px',
            height: '100px',
            borderRadius: '50%',
            background: 'var(--main-red)',
            color: 'white',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            fontSize: '2.5rem',
            fontWeight: 'bold',
            border: '3px solid var(--main-red)',
          }}>
            {user.name?.charAt(0)?.toUpperCase()}
          </div>
        )}
        <div>
          <div className="profile-name">{user.name}</div>
          <div className="profile-role">{user.role}</div>
          <div style={{ color: '#777', fontSize: '0.9rem' }}>{user.email}</div>
        </div>
      </div>

      <div className="profile-form">
        <h3>Edit Profile</h3>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Profile Picture:</label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setProfilePic(e.target.files[0])}
              style={{ padding: '8px' }}
            />
          </div>
          <div className="form-group">
            <label>Name:</label>
            <input
              type="text"
              name="name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>
          <div className="form-group">
            <label>Email (read-only):</label>
            <input
              type="email"
              value={user.email}
              readOnly
              className="readonly-field"
            />
          </div>
          <div className="form-group">
            <label>Bio:</label>
            <textarea
              name="bio"
              value={formData.bio}
              onChange={handleChange}
              rows={4}
              placeholder="Tell the community about yourself..."
            />
          </div>
          <button type="submit" className="submit-btn">Update Profile</button>
        </form>
      </div>
    </div>
  );
};

export default ProfilePage;
