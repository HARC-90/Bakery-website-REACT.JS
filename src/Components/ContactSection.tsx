import React from "react";

const ContactSection: React.FC = () => {
  return (
    <section className="contact-section" style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", background: 'url("/assets/pexels-rachel-claire-5531288.jpg") no-repeat center center', backgroundSize: "cover", padding: "20px 40px", color: "#fff", borderTop: "2px solid rgb(155,5,147)", borderBottom: "2px solid rgb(155,5,147)", position: "relative" }}>
      <div className="contact-left" style={{ maxWidth: "48%", position: "relative", zIndex: 3 }}>
        <img src="/assets/ChatGPT Image Oct 30, 2025, 01_07_07 AM.png" alt="HARCTYRES Logo" className="contact-logo" style={{ width: "300px", marginBottom: "0px" }} />
        <b><p>At HARC Bakery, we specialize in crafting fresh, delicious baked goods made with love and the finest ingredients. Reach out to us for custom orders, daily treats, and the sweetest deals in town.</p></b>
      </div>
      <div className="contact-right" style={{ maxWidth: "48%", position: "relative", zIndex: 3 }}>
        <h3 style={{ fontSize: "28px", color: "rgb(209,0,176)", marginBottom: "20px" }}>Get in Touch</h3>
        <p><strong>Phone:</strong> +92 314 209090</p>
        <p><strong>Email:</strong> habakery@gmail.com</p>
        <p><strong>Address:</strong> Tariq Road, Karachi, Pakistan</p>
      </div>
    </section>
  );
};

export default ContactSection;
