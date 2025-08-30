import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const Navbar = () => {
  const navigate = useNavigate();
  const [menuOpen, setMenuOpen] = useState(false); // track menu state

  const toggleMenu = () => {
    setMenuOpen(!menuOpen); // toggle open/close
  };

  return (
    <nav className="navbar">
      {/* Brand / Logo */}
      <h1>Coffee</h1>

      {/* Hamburger for mobile */}
      <div className="hamburger" onClick={toggleMenu}>
        <div></div>
        <div></div>
        <div></div>
      </div>

      {/* Nav Links */}
      <div className={`navlinks ${menuOpen ? "show" : ""}`}>
        <ul className="navlink2">
          <li><Link to="/" className="homeli" onClick={() => setMenuOpen(false)}>Home</Link></li>
          <li onClick={() => setMenuOpen(false)}>Mission</li>
          <li onClick={() => setMenuOpen(false)}>Vision</li>
          <li onClick={() => setMenuOpen(false)}>Services</li>
        </ul>

        {/* Buttons inside mobile menu */}
        <div className="navbtn">
          <button 
            className="login-btn" 
            onClick={() => {
              navigate("/login");
              setMenuOpen(false); // close menu after click
            }}
          >
            Login
          </button>
          <button 
            className="signup-btn" 
            onClick={() => {
              navigate("/signup");
              setMenuOpen(false); // close menu after click
            }}
          >
            Sign Up
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
