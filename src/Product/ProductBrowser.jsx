import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";
import "./ProductBrowser.css";
import Cookies from "js-cookie";

// Function to fetch products from the API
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
    // Retrieve token from cookies
    const tokenFromCookie = Cookies.get("token");
    setToken(tokenFromCookie);

    // Retrieve isAdmin flag from localStorage
    const isAdminFlag = localStorage.getItem("isAdmin");
    setIsAdmin(isAdminFlag === "true");
  }, []);

  // Load all products when the component mounts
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

  // Function to handle search for products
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

  // Function to handle form submission for making an order
  const handleSubmit = (event) => {
    event.preventDefault();
    handleOrderClick(productId, productName);
  };

  // Function to handle when "Order" button is clicked
  const handleOrderClick = async (productId, productName) => {
    try {
      if (!token) {
        throw new Error("no token found");
      }
      // Check if the user is an admin
      if (isAdmin) {
        throw new Error("You are not authorized to create orders.");
      }

      // Send a POST request to the API to create an order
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
      // Redirect to the order page after placing the order
      history.push("/order");
    } catch (error) {
      console.error("Failed to place order:", error.message);
      // Set error message if user is not authorized to make orders
      setErrorMessage(error.message);
    }
  };

  return (
    <div>
      <h1>Search for a Product</h1>
      <div className="search-bar">
        <input
          type="text"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          placeholder="Enter product name"
        />
        <button onClick={handleSearch}>Search</button>
      </div>
      <button onClick={() => history.push("/order")}>Go to Order Page</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      <div className="product-list">
        {products.map((product) => (
          <div key={product.id} className="product-card" style={{ width: "400px" }}>
            <div className="card">
              <div className="card-body">
                <h5 className="card-title">{product.name}</h5>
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
        ))}
      </div>
      <div>
        <h2>Make an Order</h2>
        <form onSubmit={handleSubmit}>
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
      </div>
      {/* Display error message if setErrorMessage is set */}
      {errorMessage && <p>Error: {errorMessage}</p>}
    </div>
  );
}

export default ProductBrowser;
