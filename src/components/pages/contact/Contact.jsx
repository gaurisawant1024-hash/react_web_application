import React from 'react';
import './contact.css';

const Contact = () => {
  return (
    <div className="pageC">
      <div className="contact-header">
        <h1>Get In Touch</h1>
        
      </div>

      

        <form className="contact-form">
          <input type="text" placeholder="Your Name" />

          <input type="email" placeholder="Your Email" />

          <input type="tel" placeholder="Phone Number" />

          <textarea placeholder="Tell us about your project"></textarea>

          <button type="submit">Book Consultation</button>
        </form>
      </div>
   
  );
};

export default Contact;