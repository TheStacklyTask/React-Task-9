import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <section className="hero">
      <div className="hero-content">
        <p className="eyebrow">SMART DIGITAL STUDIO</p>
        <h1>Build your next idea with <span>RDH Tech.</span></h1>
        <p className="hero-text">
          A modern React application demonstrating clean routing,
          nested navigation and reusable components.
        </p>
        <div className="hero-buttons">
          <Link to="/services" className="primary-btn">Explore Services</Link>
          <Link to="/about" className="secondary-btn">Learn More</Link>
        </div>
      </div>
      <div className="hero-card">
        <div className="route-icon">↗</div>
        <h3>Simple Navigation</h3>
        <p>Fast, clean and organized page transitions.</p>
      </div>
    </section>
  );
}

export default Home;