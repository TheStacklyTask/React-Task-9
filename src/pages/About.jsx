import React from "react";

function About() {
  return (
    <section className="page-section">
      <p className="eyebrow">WHO WE ARE</p>
      <h1>About RDH Tech</h1>
      <p className="section-intro">
        RDH Tech is a sample digital studio created to demonstrate
        React Router DOM concepts with a clean and responsive interface.
      </p>
      <div className="info-grid">
        <article className="info-card"><h3>01 — Clean</h3><p>Reusable components and an organized project structure.</p></article>
        <article className="info-card"><h3>02 — Flexible</h3><p>Routing makes it easy to move between different pages.</p></article>
        <article className="info-card"><h3>03 — Responsive</h3><p>The layout adapts to desktop, tablet and mobile screens.</p></article>
      </div>
    </section>
  );
}

export default About;