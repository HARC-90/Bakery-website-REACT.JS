import React from "react";
import Navbar from "../Components/Navbar";
import ContactSection from "../Components/ContactSection";
import Footer from "../Components/Footer";


const Contact: React.FC = () => {
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const myModal = new (window as any).bootstrap.Modal(
      document.getElementById("thankYouModal")
    );
    myModal.show();
    e.currentTarget.reset();
  };

  return (
    <div className="contact-page">
      {/* Navbar */}
      <Navbar />

      {/* Contact Form */}
      <div className="container py-5">
        <div className="row justify-content-center">
          <div className="col-lg-8">
            <div className="card shadow-sm">
              <div className="card-body">
                <h3 className="card-title mb-3 text-center text-pink">PLACE YOUR ORDER</h3>
                <p className="text-muted small text-center">THANK YOU FOR TRUSTING US!</p>
                <form className="needs-validation" noValidate onSubmit={handleSubmit}>
                  <div className="row g-3">
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="text" className="form-control" id="fullname" placeholder="Full Name" required />
                        <label htmlFor="fullname">Full Name</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="email" className="form-control" id="email" placeholder="name@example.com" required />
                        <label htmlFor="email">Email Address</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="password" className="form-control" id="password" placeholder="Password" required />
                        <label htmlFor="password">Password</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <select className="form-select" id="city" required>
                          <option selected disabled value="">Choose...</option>
                          <option>Karachi</option>
                          <option>Hyderabad</option>
                          <option>Lahore</option>
                          <option>Islamabad</option>
                          <option>Quetta</option>
                        </select>
                        <label htmlFor="city">City</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <label className="form-label d-block">Gender</label>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="gender" id="male" value="Male" required />
                        <label className="form-check-label" htmlFor="male">Male</label>
                      </div>
                      <div className="form-check form-check-inline">
                        <input className="form-check-input" type="radio" name="gender" id="female" value="Female" />
                        <label className="form-check-label" htmlFor="female">Female</label>
                      </div>
                    </div>
                    <div className="col-md-6">
                      <div className="form-floating">
                        <input type="tel" className="form-control" id="phone" placeholder="03xxxxxxxxx" required />
                        <label htmlFor="phone">Phone Number</label>
                      </div>
                    </div>
                    <div className="col-12">
                      <div className="form-floating">
                        <textarea className="form-control" placeholder="Enter your queries or additional information here..." id="message" style={{height:"120px"}}></textarea>
                        <label htmlFor="message">Any queries or other information</label>
                      </div>
                    </div>
                    <div className="col-12 text-center mt-4">
                      <button className="btn btn-pink btn-lg px-5" type="submit">Submit</button>
                    </div>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Section */}
      <ContactSection />

      {/* Footer */}
      <Footer />

      {/* Thank You Modal */}
      <div className="modal fade" id="thankYouModal" tabIndex={-1} aria-labelledby="thankYouModalLabel" aria-hidden="true">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content text-center">
            <div className="modal-header border-0">
              <h5 className="modal-title w-100" id="thankYouModalLabel">🎉 Thank You!</h5>
            </div>
            <div className="modal-body">
              <p>Thank you for choosing HARC Bakery! 🍞<br />We’ll get back to you soon with your order details.</p>
            </div>
            <div className="modal-footer border-0 justify-content-center">
              <button type="button" className="btn btn-primary px-4" data-bs-dismiss="modal">Close</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
