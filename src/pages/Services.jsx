import { NavLink, Outlet } from "react-router-dom";
import React from "react";

function Services() {
  const nestedClass = ({ isActive }) =>
    isActive ? "nested-link active" : "nested-link";

  return (
    <section className="page-section">
      <p className="eyebrow">OUR SERVICES</p>
      <h1>Services</h1>
      <p className="section-intro">
        Choose a service below. These are nested routes inside the Services route.
      </p>
      <div className="nested-nav">
        <NavLink to="web" className={nestedClass}>Web Development</NavLink>
        <NavLink to="app" className={nestedClass}>App Development</NavLink>
        <NavLink to="uiux" className={nestedClass}>UI/UX Design</NavLink>
      </div>
      <div className="outlet-area"><Outlet /></div>
    </section>
  );
}

export default Services;