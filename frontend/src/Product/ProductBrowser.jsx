import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import "./ProductBrowser.css";
import Cookies from "js-cookie";

const fetchProducts = async (name = "") => {
  try {
    const response = await fetch(
      name
        ? `http://localhost:3000/api/products/search?name=${name}`
        : "http://localhost:3000/api/products"
    );
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    const data = await response.json();
    console.log("Fetched products:", data);
    return data;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw error;
  }
};

function ProductBrowser() {
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [products, setProducts] = useState([]);
  const history = useHistory();
  const [token, setToken] = useState("");
  const [isAdmin, setIsAdmin] = useState(false);
  const [productName, setProductName] = useState("");
  const [productId, setProductId] = useState("");
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    const tokenFromCookie = Cookies.get("token");
    setToken(tokenFromCookie);

    const isAdminFlag = localStorage.getItem("isAdmin");
    setIsAdmin(isAdminFlag === "true");
  }, []);

  useEffect(() => {
    const loadAllProducts = async () => {
      try {
        setLoading(true);
        const allProducts = await fetchProducts();
        setProducts(allProducts);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    loadAllProducts();
  }, []);

  const handleSearch = async () => {
    try {
      setLoading(true);
      const products = await fetchProducts(searchTerm);
      setProducts(products);
      setLoading(false);
    } catch (error) {
      setError(error.message);
      setLoading(false);
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    handleOrderClick(productId, productName);
  };

  const handleOrderClick = async (productId, productName) => {
    try {
      if (!token) {
        throw new Error("no token found");
      }
      if (isAdmin) {
        throw new Error("You are not authorized to create orders.");
      }

      const orderResponse = await fetch("http://localhost:3000/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ productId, productName }),
      });
      if (!orderResponse.ok) {
        throw new Error(`Failed to place order: ${orderResponse.statusText}`);
      }
      console.log("Order placed successfully");
      history.push("/order");
    } catch (error) {
      console.error("Failed to place order:", error.message);
      setErrorMessage(error.message);
    }
  };

  return (
    <div className="product-browser">
      <div>
        <h1 style={{ color: "white" }}>Make an Order</h1>
        <form onSubmit={handleSubmit} className="order-form">
          <label>
            Product ID:
            <input
              type="text"
              value={productId}
              onChange={(e) => setProductId(e.target.value)}
              required
            />
          </label>
          <br />
          <label>
            Product Name:
            <input
              type="text"
              value={productName}
              onChange={(e) => setProductName(e.target.value)}
              required
            />
          </label>
          <br />
          <button type="submit">Order</button>
        </form>
        <h2 style={{ color: "white" }}>Search for a Product</h2>
        <div className="search-bar">
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Enter product name"
          />
          <button onClick={handleSearch}>Search</button>
        </div>
      </div>

      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card">
            <div className="img-card">
              <img
                src={product.image}
                alt={product.name}
                className="product-image"
              />
              <div className="overlay">
                <div
                  className="card-body"
                  style={{
                    background: "black",
                    boxSizing: "100%",
                    color: "white",
                  }}>
                  <h5 className="card-title" style={{ color: "darkred" }}>
                    {product.name}
                  </h5>
                  <p className="card-text">
                    <strong>Body Type:</strong> {product.bodytype}
                  </p>
                  <p className="card-text">
                    <strong>Color:</strong> {product.color}
                  </p>
                  <p className="card-text">
                    <strong>Model:</strong> {product.model}
                  </p>
                  <p className="card-text">
                    <strong>Price:</strong> ${product.price}
                  </p>
                  <p className="card-text">
                    <strong>Product ID:</strong> {product._id}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {errorMessage && <p className="error-message">Error: {errorMessage}</p>}
    </div>
  );
}

export default ProductBrowser;
