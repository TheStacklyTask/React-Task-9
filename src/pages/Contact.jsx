import React from "react";

function Contact() {
  return (
    <section className="page-section contact-section">
      <div>
        <p className="eyebrow">GET IN TOUCH</p>
        <h1>Let's create something useful.</h1>
        <p className="section-intro">
          Have an idea? Send us a message and our team will get back to you.
        </p>
      </div>
      <form className="contact-form">
        <input type="text" placeholder="Your Name" />
        <input type="email" placeholder="Email Address" />
        <textarea placeholder="Tell us about your project"></textarea>
        <button type="button" className="primary-btn">Send Message</button>
      </form>
    </section>
  );
}

export default Contact;