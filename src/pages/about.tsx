// About.tsx
import React from "react";
import Navbar from "../Components/Navbar";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";

const About: React.FC = () => {
  return (
    <div>
      {/* Navbar */}
      <Navbar />

      {/* Hero Section */}
      <div className="text-center text-white mt-5 mb-4" style={{ maxWidth: "900px", margin: "0 auto" }}>
        <h1 className="fw-bold" style={{ color: "#cf0754" }}>HA-BAKERY</h1>
        <p className="lead text-light mx-auto" style={{ maxWidth: "850px", lineHeight: 1.6 }}>
          Founded with a passion for sweetness and quality, <b>HA Bakery</b> brings you freshly baked delights made with the finest ingredients and a touch of love. From soft, buttery croissants to creamy cakes and crisp cookies, every bite reflects our dedication to perfection and freshness. Our bakers use traditional recipes blended with modern flavors to ensure every treat feels like home.
        </p>
        <p className="lead text-light mx-auto" style={{ maxWidth: "850px", lineHeight: 1.6 }}>
          At HA Bakery, we believe in creating moments of joy. Whether it’s your morning coffee companion or a celebration cake for your special day, we bake with care so that each product tells a story of taste, texture, and craftsmanship. Visit us and experience the aroma, warmth, and happiness that define HA Bakery — where every bite is baked from the heart.
        </p>
      </div>

      {/* Video Carousel */}
      <div id="harcVideoCarousel" className="carousel slide mt-4" data-bs-ride="carousel" data-bs-interval="10000">
        <div className="carousel-inner">
          <div className="carousel-item active">
            <video className="d-block w-100" autoPlay loop muted playsInline>
              <source src="/assets/v.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="carousel-item">
            <video className="d-block w-100" autoPlay loop muted playsInline>
              <source src="/assets/v1.mp4" type="video/mp4" />
            </video>
          </div>
          <div className="carousel-item">
            <video className="d-block w-100" autoPlay loop muted playsInline>
              <source src="/assets/v2.mp4" type="video/mp4" />
            </video>
          </div>
        </div>
        <button className="carousel-control-prev" type="button" data-bs-target="#harcVideoCarousel" data-bs-slide="prev">
          <span className="carousel-control-prev-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Previous</span>
        </button>
        <button className="carousel-control-next" type="button" data-bs-target="#harcVideoCarousel" data-bs-slide="next">
          <span className="carousel-control-next-icon" aria-hidden="true"></span>
          <span className="visually-hidden">Next</span>
        </button>
      </div>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />
    </div>
  );
};

export default About;
