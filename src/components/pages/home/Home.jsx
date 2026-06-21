import React from 'react';
import "./home.css";

const Home = () => {
  return (
    <>
      {/* Hero Banner */}
      <section className="hero">
        <div className="hero-content">
          <h1>WELCOME TO INNER</h1>
          <p>INNOVATIVE IDEAS STYLIDH DESIGNS</p>
        </div>
      </section>

      {/* About Section */}
      <section className="about">
        <div className="about-image">
          <img
            src="https://images.unsplash.com/photo-1484154218962-a197022b5858?w=800"
            alt="Interior Design"
          />
        </div>
        <div className="about-content">
          <h5>WELCOME TO INNER</h5>
          <h2>INNOVATIVE IDEAS STYLISH DESIGNS</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts. Separated they live in Bookmarks grove right at the coast of the Semantics, a large language ocean.
          </p>
          <button>READ MORE</button>
          <div className="stats">
            <div>
              <h3>25+</h3>
              <p>Years of Experience</p>
            </div>
            <div>
              <h3>1250+</h3>
              <p>Projects Completed</p>
            </div>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="choose">
        <div className="choose-left">
          <h2>WHY CHOOSE US</h2>
          <p>
            We provide creative solutions with professional planning and execution.
          </p>
          <button>VIEW ALL</button>
        </div>
        <div className="choose-right">
          <div className="box">
            <h3>Fast Building</h3>
            <p>Efficient and timely project completion.</p>
          </div>
          <div className="box">
            <h3>Smartly Execute</h3>
            <p>Professional management of every detail.</p>
          </div>
          <div className="box">
            <h3>Carefully Planned</h3>
            <p>Thoughtful designs that fit your needs.</p>
          </div>
          <div className="box">
            <h3>Perfect Design</h3>
            <p>Elegant and modern interior solutions.</p>
          </div>
        </div>
      </section>

      {/* Interior Design Section */}
      <section className="interior">
        <div className="interior-text">
          <h5>AWARD WINNING</h5>
          <h2>INTERIOR DESIGN</h2>
          <p>
            Our experienced team transforms spaces into functional and beautiful environments.
          </p>
          <button>READ MORE</button>
        </div>
        <div className="interior-image">
          <img
            src="https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800"
            alt="Interior Room"
          />
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="cta">
        <div className="cta-content">
          <h2>Ready To Start New Project With Us?</h2>
          <p>
            Far far away, behind the word mountains, far from the countries Vokalia and Consonantia, there live the blind texts.
          </p>
          <button>CONTACT US</button>
        </div>
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>One day, we will leave the blind text behind and build something beautiful.</p>
        <p>© 2026 All rights reserved.</p>
      </footer>
    </>
  );
};

export default Home;