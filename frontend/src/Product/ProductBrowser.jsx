import React, { useState, useEffect } from "react";
import { useHistory } from "react-router-dom";

const fetchProducts = async (name = "") => {
  try {
    const response = await fetch(
      `http://localhost:3000/api/products?name=${name}`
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
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const history = useHistory();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts(searchTerm);
        setProducts(products);
        setLoading(false);
      } catch (error) {
        setError(error.message);
        setLoading(false);
      }
    };

    if (searchTerm.trim() !== "") {
      loadProducts();
    } else {
      setProducts([]);
      setLoading(false);
    }
  }, [searchTerm]);

  const handleSearch = () => {
    setLoading(true);
    // Call loadProducts in useEffect
  };

  const handleOrderClick = () => {
    history.push("/order");
  };

  return (
    <div>
      <h1>Product Search</h1>
      <input
        type="text"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Enter product name"
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={handleOrderClick}>Go to Order Page</button>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      <ul>
        {products.map((product) => (
          <li key={product.id}>{product.name}</li>
        ))}
      </ul>
    </div>
  );
}

export default ProductBrowser;
