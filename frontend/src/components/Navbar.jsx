import React, { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import logoImage from "../assets/logo.png";
import porschetext from "../assets/porsche.png";
import "bootstrap/dist/css/bootstrap.min.css";
import "./navbar.css";
import { Modal, Button } from "react-bootstrap";
import Cookies from "js-cookie";
// Ensure Bootstrap JavaScript is included
import "bootstrap/dist/js/bootstrap.bundle.min.js";

function Navbar() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [isAdmin, setIsAdmin] = useState(false); // Track user's admin status
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  useEffect(() => {
    // Check if user is logged in and isAdmin on component mount
    const token = Cookies.get("token");
    const isAdminStored = localStorage.getItem("isAdmin");

    if (token && isAdminStored === "true") {
      setIsLoggedIn(true);
      setIsAdmin(true);
    }
  }, []);

  const handleLogin = () => {
    // Simulate login and set token in localStorage
    localStorage.setItem("authToken", "your-auth-token");
    if (localStorage.getItem("authToken") === "your-auth-token")
      setIsLoggedIn(true);
    // For demonstration purposes, let's assume the user is an admin
    setIsAdmin(true); // Set isAdmin to true
  };
const handleLogout = () => {
    // Clear token from localStorage and update state
    Cookies.remove("token");

    // Remove the isAdmin from localStorage
    localStorage.removeItem("isAdmin");

    setIsLoggedIn(false);
    setIsAdmin(false); // Set isAdmin to false
    setShowLogoutModal(false); // Close the modal
  };

  const handleShowLogoutModal = () => {
    setShowLogoutModal(true);
  };

  const handleCloseLogoutModal = () => {
    setShowLogoutModal(false);
  };

  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-light">
      <div className="container-fluid">
        <div className="d-flex align-items-center">
          <Link className="navbar-brand me-auto" to="/home">
            <img src={logoImage} alt="Logo" />
          </Link>
          <Link className="nav-link" to="/home">
            Home
          </Link>
          <Link className="nav-link" to="/contact">
            Contact
          </Link>
          <Link className="nav-link" to="/products">
            Products
          </Link>
        </div>
        <img style={{ width: "30%" }} src={porschetext} alt="Logo" />
        <div>
          <ul className="navbar-nav">
            <li className="nav-item"></li>
            <li className="nav-item">
              <Link className="nav-link" to="/order">
                Order
              </Link>
            </li>
            {isAdmin && ( // Conditionally render Control button if user is admin
              <li className="nav-item">
                <Link className="nav-link" to="/control">
                  Control
                </Link>
              </li>
            )}
            <li className="nav-item">
              {isLoggedIn ? (
                <Link
                  className="nav-link"
                  to="#"
                  onClick={handleShowLogoutModal}>
                  Logout
                </Link>
              ) : (
                <Link className="nav-link" to="/login" onClick={handleLogin}>
                  Login
                </Link>
              )}
            </li>
          </ul>
        </div>
      </div>
      <Modal show={showLogoutModal} onHide={handleCloseLogoutModal}>
        <Modal.Header closeButton>
          <Modal.Title>Confirm Logout</Modal.Title>
        </Modal.Header>
        <Modal.Body>Are you sure you want to log out?</Modal.Body>
        <Modal.Footer>
          <Button variant="secondary" onClick={handleCloseLogoutModal}>
            Cancel
          </Button>
          <Button variant="primary" onClick={handleLogout}>
            Logout
          </Button>
        </Modal.Footer>
      </Modal>
    </nav>
  );
}

export default Navbar;
