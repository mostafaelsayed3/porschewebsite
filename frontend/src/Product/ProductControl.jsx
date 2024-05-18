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
  const [image, setImage] = useState("");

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
    try {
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
        image,
      };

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
  const updateProduct = async () => {
    try {
      if (!token) {
        // Redirect the user to the login page if the token is missing
        window.location.href = "/login";
        return;
      }

      // Check if the user is an admin
      if (!isAdmin) {
        setErrorMessage("You are not authorized to update products.");
        return;
      }

      // Validate if the ID is provided
      if (!id) {
        setErrorMessage("Please provide the ID of the product to update.");
        return;
      }

      // Construct the product data object with only provided fields
      const productData = {};
      if (name) productData.name = name;
      if (price) productData.price = price;
      if (bodytype) productData.bodytype = bodytype;
      if (color) productData.color = color;
      if (model) productData.model = model;
      if (image) productData.image = image;

      const response = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });

      if (!response.ok) {
        throw new Error("Failed to update product");
      }

      const data = await response.json();
      console.log("Product updated successfully:", data);
      setSuccessMessage("Product updated successfully.");
      setErrorMessage("");
    } catch (error) {
      console.error("Error updating product:", error);
      setErrorMessage("Failed to update product");
      setSuccessMessage("");
    }
  };

  const deleteProduct = async () => {
    try {
      if (!token) {
        // Redirect the user to the login page if the token is missing
        window.location.href = "/login";
        return;
      }

      // Check if the user is an admin
      if (!isAdmin) {
        setErrorMessage("You are not authorized to delete products.");
        return;
      }

      // Validate if the ID is provided
      if (!id) {
        setErrorMessage("Please provide the ID of the product to delete.");
        return;
      }

      const response = await fetch(`http://localhost:3000/api/products/${id}`, {
        method: "DELETE",
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });

      if (!response.ok) {
        throw new Error("Failed to delete product");
      }

      setSuccessMessage("Product deleted successfully.");
      setErrorMessage("");
    } catch (error) {
      console.error("Error deleting product:", error);
      setErrorMessage("Failed to delete product");
      setSuccessMessage("");
    }
  };

  return (
    <div className="container-pc">
      <h1>Product Control</h1>
      <div className="container-card">
        <label htmlFor="id">ID:</label>
        <input
          type="text"
          name="id"
          placeholder="Product ID"
          value={id}
          onChange={(e) => setId(e.target.value)}
        />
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
        <label htmlFor="image">Image URL:</label>
        <input
          style={{ background: "white", color: "black" }}
          type="text"
          name="image"
          placeholder="Product Image URL"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
      </div>

      <div className="button-container">
        <button onClick={createProduct} style={{ backgroundColor: "green" }}>
          Create Product
        </button>
        <button onClick={updateProduct} style={{ backgroundColor: "blue" }}>
          Update Product
        </button>
        <button onClick={deleteProduct} style={{ backgroundColor: "red" }}>
          Delete Product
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
