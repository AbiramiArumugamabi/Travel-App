import React from "react";
import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      {/* LEFT SIDE */}
      <div className="nav-left">
        <h2 style={{color:"black"}}className="logo">✈️ WAY TO JOY</h2>

        <Link to="/" className="nav-link">Home</Link>
        <Link to="/destination" className="nav-link">Destination</Link>
        <Link to="/about" className="nav-link">About</Link>
        <Link to="/package" className="nav-link">Package</Link>
        <Link to="/gallary" className="nav-link">Gallary</Link>
        <Link to="/review" className="nav-link">Reviews</Link>
        <Link to="/contact" className="nav-link">Contact</Link>
      </div>

      {/* RIGHT SIDE */}
      <div className="nav-right">
        <Link to="/adminlogin" className="nav-btn admin">
          Admin Login
        </Link>

        <Link to="/login" className="nav-btn user">
          User Login
        </Link>

        <Link to="/register" className="nav-btn register">
          Register
        </Link>
      </div>

    </nav>
  );
}

export default Navbar;
