import React from 'react'
import "./navbar.css"
import logo from "../../assets/icons/logo.png"
import { useState } from 'react'

const Navbar = () => {

  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar-container">

        <div className="logo">
          <img src={logo} alt="BeeOnline" />
        </div>

        <nav className={`nav-links ${menuOpen ? "active" : ""}`}>
          <a href="#">Home</a>
          <a href="#">About Us</a>
          <a href="#">Services</a>
          <a href="#">Cyber Security</a>
          <a href="#">Career</a>
          <a href="#">Blog</a>
          <a href="#">Contact</a>
        </nav>

        <button className="contact-btn">Contact Us</button>

        <div
          className="hamburger"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          ☰
        </div>

      </div>
    </header>
  );
}

export default Navbar