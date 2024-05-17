import React from "react";
import "./Contact.css";

function ContactPage() {
  const handleSubmit = (event) => {
    event.preventDefault();
    window.location.href = "Contact.html"; // Assuming you want to redirect to the same page after form submission
  };

  return (
    <div className="contact-container">
      <div id="header"></div>

      <div className="contact-card">
        <h1>Contact Us</h1>
        <div className="contact-card-body">
          <form onSubmit={handleSubmit}>
            <div className="contact-card-group">
              <label htmlFor="name">Your Name:</label>
              <input
                type="text"
                className="contact-form-control"
                id="name"
                name="name"
                required
              />
            </div>
            <div className="contact-card-group">
              <label htmlFor="email">Your Email:</label>
              <input
                type="email"
                className="contact-form-control"
                id="email"
                name="email"
                required
              />
            </div>
            <div className="contact-card-group">
              <label htmlFor="message">Message:</label>
              <textarea
                className="contact-form-control"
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

      <div className="contact-card">
        <h1>Contact Details</h1>
        <p>Email: contact@example.com</p>
        <p>Phone: +1234567890</p>
        <p>Address: 123 Main St, City, Country</p>
      </div>
    </div>
  );
}

export default ContactPage;
