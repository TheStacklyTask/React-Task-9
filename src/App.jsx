import React from "react";
import { Routes, Route } from "react-router-dom";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import About from "./pages/About";
import Services from "./pages/Services";
import WebDevelopment from "./pages/WebDevelopment";
import AppDevelopment from "./pages/AppDevelopment";
import UIUXDesign from "./pages/UIUXDesign";
import Products from "./pages/Products";
import Contact from "./pages/Contact";

function App() {
  return (
    <div className="app">
      <Navbar />

      <main className="main-content">
        <Routes>

         
          <Route path="/" element={<Home />} />

          <Route path="/about" element={<About />} />

          
          <Route path="/services" element={<Services />}>
            <Route path="web" element={<WebDevelopment />} />
            <Route path="app" element={<AppDevelopment />} />
            <Route path="uiux" element={<UIUXDesign />} />
          </Route>

          <Route path="/products" element={<Products />} />

          <Route path="/contact" element={<Contact />} />

          
          <Route
            path="*"
            element={
              <section className="page-section">
                <h1>404 - Page Not Found</h1>
                <p>The page you are looking for does not exist.</p>
              </section>
            }
          />

        </Routes>
      </main>

      <Footer />
    </div>
  );
}

export default App;