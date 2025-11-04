import React from "react";
import { Link } from "react-router-dom";

const Navbar: React.FC = () => {
  return (
    <nav className="navbar navbar-expand-lg rounded-pill shadow-sm" style={{ background: "linear-gradient(90deg,#ad5605,#63390a)" }}>
      <div className="container-fluid justify-content-center">
        <Link className="navbar-brand me-3" to="/">
          <img src="/assets/ChatGPT Image Oct 30, 2025, 01_07_07 AM.png" alt="HARC Bakery Logo" height="45" />
        </Link>
        <ul className="navbar-nav">
          <li className="nav-item mx-2"><Link className="nav-link text-white fw-semibold active" to="/">Home</Link></li>
          <li className="nav-item mx-2"><Link className="nav-link text-white fw-semibold" to="/products">Products</Link></li>
          <li className="nav-item mx-2"><Link className="nav-link text-white fw-semibold" to="/about">About Us</Link></li>
          <li className="nav-item mx-2"><Link className="nav-link text-white fw-semibold" to="/contact">Contact Us</Link></li>
        </ul>
      </div>
    </nav>
  );
};

export default Navbar;
