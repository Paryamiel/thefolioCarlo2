import React, { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

const ThankYouPage = () => {
  const navigate = useNavigate();

  useEffect(() => {
    const timer = setTimeout(() => {
      navigate('/');
    }, 3000);
    return () => clearTimeout(timer);
  }, [navigate]);

  return (
    <main className="thank-you-content">
      <h2 style={{ color: 'var(--main-red)', fontSize: '2.5rem' }}>SUCCESS!</h2>
      <p style={{ fontSize: '1.2rem', marginTop: '10px' }}>Welcome to the crew. Your registration is complete.</p>
      <p style={{ color: '#777' }}>Returning to home page in 3 seconds...</p>
      <div className="timer-bar">
        <div className="timer-progress"></div>
      </div>
    </main>
  );
};

export default ThankYouPage;
