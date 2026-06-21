import React from 'react';
import "./about.css";

const About = () => {
  return (
    <div className="about-container">

      <div className="hero-section">
        <h1>About Us</h1>
        <p>
          We help businesses expand globally by providing simple,
          innovative, and efficient workforce management solutions.
        </p>
      </div>

      <div className="about-content">
        <div className="cardA">
          <h2>Our Mission</h2>
          <p>
            Our mission is to simplify workforce management and help
            organizations achieve growth through technology-driven solutions.
          </p>
        </div>

        <div className="cardA">
          <h2>Our Vision</h2>
          <p>
            We aim to become a trusted global partner for businesses
            seeking efficient employee management and operational excellence.
          </p>
        </div>

        <div className="cardA">
          <h2>Why Choose Us?</h2>
          <ul>
            <li>Easy Employee Management</li>
            <li>Secure Data Storage</li>
            <li> User-Friendly Interface</li>
            <li>Fast and Reliable Support</li>
            <li>Modern Technology Solutions</li>
          </ul>
        </div>
      </div>

      <div className="stats-section">
        <div className="stat-box">
          <h3>500+</h3>
          <p>Clients</p>
        </div>

        <div className="stat-box">
          <h3>1000+</h3>
          <p>Projects Completed</p>
        </div>

        <div className="stat-box">
          <h3>24/7</h3>
          <p>Support</p>
        </div>
      </div>

    </div>
  );
};

export default About