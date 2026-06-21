import React from 'react';
import './services.css';

const Services = () => {
  return (
    <div className="page">
      <h1>Our Services</h1>
      <p>We create beautiful and functional spaces that reflect your style.</p>

      <div className="service-container">
        <div className="service-card">
          <h2>Residential Design</h2>
          <p>Designing comfortable and stylish homes tailored to your needs.</p>
        </div>

        <div className="service-card">
          <h2>Commercial Design</h2>
          <p>Creating productive and attractive office and business spaces.</p>
        </div>

        <div className="service-card">
          <h2>Space Planning</h2>
          <p>Optimizing layouts to make the best use of available space.</p>
        </div>

        <div className="service-card">
          <h2>Furniture Selection</h2>
          <p>Helping you choose furniture that complements your interiors.</p>
        </div>

        <div className="service-card">
          <h2>Lighting Design</h2>
          <p>Enhancing ambiance through effective lighting solutions.</p>
        </div>

        <div className="service-card">
          <h2>Renovation Consultation</h2>
          <p>Expert guidance for transforming existing spaces.</p>
        </div>
      </div>
    </div>
  );
};

export default Services;