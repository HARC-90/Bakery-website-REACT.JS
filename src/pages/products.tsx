import React from "react";
import Navbar from "../Components/Navbar";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";
import "./home.css"; // tumhara custom CSS

const productsData = [
  {
    title: "Chocolate Fudge Cake",
    category: "Cake",
    desc: "Rich, moist chocolate cake topped with smooth ganache.",
    size: "1 Kg",
    price: "Rs. 1,800",
    img: "/assets/cc.jpg"
  },
  {
    title: "Vanilla Cupcakes (Pack of 6)",
    category: "Cupcakes",
    desc: "Soft vanilla cupcakes with creamy frosting.",
    size: "6 pcs",
    price: "Rs. 950",
    img: "/assets/vc.jpg"
  },
  {
    title: "Blueberry Muffin",
    category: "Muffin",
    desc: "Freshly baked muffins with juicy blueberries.",
    size: "1 Pc",
    price: "Rs. 250",
    img: "/assets/b.jpg"
  },
  {
    title: "Assorted Cookies Box",
    category: "Cookies",
    desc: "Crunchy cookies with chocolate chips and nuts.",
    size: "12 pcs",
    price: "Rs. 700",
    img: "/assets/c.jpg"
  },
  {
    title: "Red Velvet Cake",
    category: "Cake",
    desc: "Classic red velvet with cream cheese frosting.",
    size: "1 Kg",
    price: "Rs. 2,200",
    img: "/assets/r.jpg"
  },
  {
    title: "Croissant",
    category: "Pastry",
    desc: "Buttery, flaky French-style croissant.",
    size: "1 Pc",
    price: "Rs. 300",
    img: "/assets/p.jpg"
  }
];

const Products: React.FC = () => {
  return (
    <div
      className="container py-3 products-page"
      style={{
        background: 'url("/assets/pexels-daliladalprat-2043569.jpg") no-repeat center center fixed',
        backgroundSize: "cover",
        minHeight: "100vh"
      }}
    >
      {/* Navbar Component */}
      <Navbar />

      {/* Page Title */}
      <h4 className="text-center text-success mt-4 fw-bold">
        Taste the Sweetness of HARC Bakery
      </h4>

      {/* Products Cards */}
      <div className="row justify-content-center mt-4">
        {productsData.map((item, idx) => (
          <div className="col-lg-4 col-md-6 mb-4" key={idx}>
            <div className="card text-center bg-light text-dark h-100 border-3 border-success">
              <img
                src={item.img}
                className="card-img-top"
                alt={item.title}
                style={{ height: "250px", objectFit: "cover" }}
              />
              <div className="card-body d-flex flex-column">
                <h5 className="card-title fw-bold text-success">{item.title}</h5>
                <p className="card-text">Category: {item.category}</p>
                <p className="card-text">{item.desc}</p>
                <p className="card-text">Size: {item.size}</p>
                <p className="text-success fw-bold mt-auto">Price: {item.price}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Contact Section Component */}
      <ContactSection />

      {/* Footer Component */}
      <Footer />
    </div>
  );
};

export default Products;
