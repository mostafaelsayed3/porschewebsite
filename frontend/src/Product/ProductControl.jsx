import React, { useState } from "react";
import "./ProductControl.css";

const ProductControl = ({ token }) => {
  const [productData, setProductData] = useState({
    id: "",
    name: "",
    price: 0,
    bodytype: "",
    color: "",
    model: "",
  });

  const handleInputChange = (event) => {
    const { name, value } = event.target;
    setProductData((prevData) => ({
      ...prevData,
      [name]: value,
    }));
  };

  const createProduct = async () => {
    try {
      const response = await fetch("http://localhost:3000/api/products", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify(productData),
      });
      const data = await response.json();
      console.log("Product created:", data);
      // You can handle successful creation here (e.g., show a success message)
    } catch (error) {
      console.error("Error creating product:", error);
      // Handle error (e.g., show an error message)
    }
  };

  const deleteProduct = async () => {
    const productId = productData.id;
    try {
      const response = await fetch(
        `http://localhost:3000/api/products/${productId}`,
        {
          method: "DELETE",
          headers: {
            Authorization: `Bearer ${token}`,
          },
        }
      );
      if (response.ok) {
        console.log("Product deleted successfully");
        // You can handle successful deletion here
      } else {
        console.error("Failed to delete product:", response.statusText);
        // Handle deletion failure (e.g., show an error message)
      }
    } catch (error) {
      console.error("Error deleting product:", error);
      // Handle error (e.g., show an error message)
    }
  };

  const updateProduct = async () => {
    const productId = productData.id;
    try {
      const response = await fetch(
        `http://localhost:3000/api/products/${productId}`,
        {
          method: "PUT",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify(productData),
        }
      );
      const data = await response.json();
      console.log("Product updated:", data);
      // You can handle successful update here (e.g., show a success message)
    } catch (error) {
      console.error("Error updating product:", error);
      // Handle error (e.g., show an error message)
    }
  };

  return (
    <div className="container">
      <h1>Product Control</h1>
      <div className="container-card">
        <input
          type="text"
          name="id"
          placeholder="Product ID"
          value={productData.id}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={productData.name}
          onChange={handleInputChange}
        />
        <input
          type="number"
          name="price"
          placeholder="Price"
          value={productData.price}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="bodytype"
          placeholder="Body Type"
          value={productData.bodytype}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="color"
          placeholder="Color"
          value={productData.color}
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="model"
          placeholder="Model"
          value={productData.model}
          onChange={handleInputChange}
        />
        <button onClick={createProduct} style={{ backgroundColor: "green" }}>
          Create Product
        </button>

        <button onClick={deleteProduct} style={{ backgroundColor: "red" }}>
          Delete Product
        </button>
        <button
          onClick={updateProduct}
          style={{ backgroundColor: "greenyellow" }}>
          Update Product
        </button>
      </div>
    </div>
  );
};

export default ProductControl;
