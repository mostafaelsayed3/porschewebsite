import "./App.css";
import React, { useState } from "react";
import { BrowserRouter as Router, Route, useLocation } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./pages/Home";
import RegisterPage from "./pages/RegisterPage";
import Contact from "./pages/Contact";
import ProductControl from "./Product/ProductControl";
import ProductBrowser from "./Product/ProductBrowser";
import Login from "./pages/LoginPage";
import OrderPage from "./Product/OrderPage";
import { Link } from "react-router-dom";

function WelcomeCard() {
  const location = useLocation();

  // Check if the current location is not the root ("/") route
  if (location.pathname !== "/") {
    return null; // If not on the root route, return null to hide the welcome card
  }

  return (
    <div className="welcome-card">
      <h1>Welcome to Porsche</h1>
      <p>Experience the thrill of luxury.</p>
      <Link to="/login">
        <button className="login-button">Login</button>
      </Link>
    </div>
  );
}
function App() {
  return (
    <>
      <Router>
        <div className="app-container">
          <Navbar />
          <WelcomeCard />
          <Route path="/home" component={Home} />

          <Route path="/register" component={RegisterPage} />
          <Route path="/contact" component={Contact} />
          <Route path="/products" component={ProductBrowser} />
          <Route path="/control" component={ProductControl} />
          <Route path="/order" component={OrderPage} />
          <Route path="/login" component={Login} />
        </div>
      </Router>
    </>
  );
}

export default App;
