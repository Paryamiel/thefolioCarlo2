import React from 'react';
import { Link } from 'react-router-dom';

const HomePage = () => {
  return (
    <div>
      <section className="hero">
        <h1>Mobile Powered Automotive Shots</h1>
        <p>Capturing BAGUIO's finest cars using nothing but an iPhone.</p>
      </section>

      <section>
        <h2>The Big Boys Philosophy</h2>
        <p>We believe the best camera is the one in your pocket. <b>BIG BOYS PHOTOGRAPHY</b> specializes in mobile automotive visuals, proving that with the right angles and lighting, an iPhone can rival any DSLR.</p>
        <ul style={{ marginTop: '15px', paddingLeft: '20px' }}>
          <li>Specialized iPhone Workflow</li>
          <li>Natural Light Optimization</li>
          <li>Static Shot Specialists</li>
          <li>Mobile Post-Processing Mastery</li>
        </ul>
      </section>

      <section className="flex-container">
        <div className="card">
          <h3>Latest Pictures</h3>
          <div className="window-grid">
            <img src="/images/IMG_1.jpg" alt="Car 1" />
            <img src="/images/IMG_2.jpg" alt="Car 2" />
            <img src="/images/IMG_3.jpg" alt="Car 3" />
            <img src="/images/IMG_4.jpg" alt="Car 4" />
          </div>
        </div>
        <div className="card">
          <h3>Night Sessions</h3>
          <p>Exploring the "Night Mode" capabilities of mobile sensors.</p>
          <img src="/images/IMG_3290.jpg" style={{ width: '100%', marginTop: '10px', borderRadius: '4px' }} alt="Night Session" />
        </div>
      </section>

      <section>
        <h2>Welcome to Big Boys Photography</h2>
        <p>The premier hub for automotive enthusiasts in Baguio City. We don't just take pictures; we capture the soul of the machine. Using the advanced sensors of modern iPhones, we prove that professional-grade automotive art doesn't require bulky DSLR cameras.</p>
        <p style={{ marginTop: '15px' }}>Our mission is to document the vibrant car culture of the Philippines, focusing on the sleek lines, raw power, and unique modifications that make every ride a masterpiece. Whether we are shooting a classic restoration or a modern tuner, our goal is to highlight the personality of the build. Browse our latest 'Garage Sessions' to see how we use natural light and Baguio's unique atmosphere to create cinematic rollers and static displays.</p>
      </section>

      <section style={{ textAlign: 'center' }}>
        <h3>Want to join the crew?</h3>
        <p style={{ marginBottom: '20px' }}>Sign up for weekly tips and car photography gear guides.</p>
        <Link to="/register" className="submit-btn" style={{ display: 'inline-block', width: 'auto', padding: '15px 40px', textDecoration: 'none' }}>
          Join the Crew
        </Link>
      </section>
    </div>
  );
};

export default HomePage;
