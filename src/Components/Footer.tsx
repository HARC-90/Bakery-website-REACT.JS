import React from "react";

const Footer: React.FC = () => {
  return (
    <footer className="footer" style={{ backgroundColor: "#000", borderTop: "2px solid rgb(155,5,147)", boxShadow: "0 -2px 10px #5c045444", padding: "20px 40px", textAlign: "center", color: "#fff" }}>
      <div className="footer-bottom" style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap" }}>
        <p>Copyright © 2025 HARC Bakery - All Rights Reserved</p>
        <div className="footer-links">
          <a href="#" style={{ color: "#fff", textDecoration: "none", margin: "0 10px", fontSize: "14px" }}>Privacy Policy</a>
          <span style={{ color: "#888" }}>•</span>
          <a href="#" style={{ color: "#fff", textDecoration: "none", margin: "0 10px", fontSize: "14px" }}>Terms & Conditions</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
