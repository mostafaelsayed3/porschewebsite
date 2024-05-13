import React from "react";
import "../styles/Contact.css";
function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.href = "Contact.html"; // Assuming you want to redirect to the same page after form submission
  };

  return (
    <div className="container">
      <div id="header"></div>

      <div
        className="custom-card"
        style={{ backgroundColor: "white", color: "black" }}>
        <h1>Contact Us</h1>
        <div className="contact-form">
          <form onSubmit={handleSubmit}>
            <div className="form-group">
              <label htmlFor="name">Your Name:</label>
              <input
                type="text"
                className="form-control"
                id="name"
                name="name"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="email">Your Email:</label>
              <input
                type="email"
                className="form-control"
                id="email"
                name="email"
                required
              />
            </div>
            <div className="form-group">
              <label htmlFor="message">Message:</label>
              <textarea
                className="form-control"
                id="message"
                name="message"
                rows="5"
                required></textarea>
            </div>
            <button type="submit" className="btn btn-primary">
              Submit
            </button>
          </form>
        </div>
      </div>

      <div
        className="custom-card"
        style={{ backgroundColor: "white", color: "black" }}>
        <h1>Contact Details</h1>
        <p>Email: contact@example.com</p>
        <p>Phone: +1234567890</p>
        <p>Address: 123 Main St, City, Country</p>
      </div>
    </div>
  );
}

export default ContactPage;
