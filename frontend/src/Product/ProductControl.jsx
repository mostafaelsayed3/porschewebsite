import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import "./ProductControl.css";

function ProductControl() {
  const [token, setToken] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [id, setId] = useState("");
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [bodytype, setBodytype] = useState("");
  const [color, setColor] = useState("");
  const [model, setModel] = useState("");

  const [successMessage, setSuccessMessage] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    // Retrieve token from cookies
    const tokenFromCookie = Cookies.get("token");
    setToken(tokenFromCookie);

    // Retrieve isAdmin flag from localStorage
    const isAdminFlag = localStorage.getItem("isAdmin");
    setIsAdmin(isAdminFlag === "true");
  }, []);

  const createProduct = async () => {
    if (!token) {
      // Redirect the user to the login page if the token is missing
      window.location.href = "/login";
      return;
    }

    // Check if the user is an admin
    if (!isAdmin) {
      setErrorMessage("You are not authorized to create products.");
      return;
    }

    const productData = {
      name,
      price,
      bodytype,
      color,
      model,
    };

    try {
      const response = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error("Failed to create product");
      }

      const data = await response.json();
      console.log("Product created successfully:", data);
      setSuccessMessage("Product created successfully.");
      setErrorMessage("");
    } catch (error) {
      console.error("Error creating product:", error);
      setErrorMessage("Failed to create product");
      setSuccessMessage("");
    }
  };

  return (
    <div className="container">
      <h1>Product Control</h1>
      <div className="container-card">
        <label htmlFor="name">Name:</label>
        <input
          type="text"
          name="name"
          placeholder="Product Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <label htmlFor="price">Price:</label>
        <input
          type="number"
          name="price"
          placeholder="Product Price"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
        />
        <label htmlFor="bodytype">Body Type:</label>
        <input
          type="text"
          name="bodytype"
          placeholder="Product Body Type"
          value={bodytype}
          onChange={(e) => setBodytype(e.target.value)}
        />
        <label htmlFor="color">Color:</label>
        <input
          type="text"
          name="color"
          placeholder="Product Color"
          value={color}
          onChange={(e) => setColor(e.target.value)}
        />
        <label htmlFor="model">Model:</label>
        <input
          type="text"
          name="model"
          placeholder="Product Model"
          value={model}
          onChange={(e) => setModel(e.target.value)}
        />
      </div>
      <div className="button-container">
        <button onClick={createProduct} style={{ backgroundColor: "green" }}>
          Create Product
        </button>
      </div>
      {successMessage && (
        <div className="success-message">{successMessage}</div>
      )}
      {errorMessage && <div className="error-message">{errorMessage}</div>}
    </div>
  );
}

export default ProductControl;
