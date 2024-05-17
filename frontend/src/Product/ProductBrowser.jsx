import React, { useState, useEffect } from "react";

const fetchProducts = async () => {
  try {
    const response = await fetch("http://localhost:3000/api/products");
    if (!response.ok) {
      throw new Error(`Network response was not ok: ${response.statusText}`);
    }
    const data = await response.json();
    console.log("Fetched products:", data); // Debug log to check fetched data
    return data;
  } catch (error) {
    console.error("Failed to fetch products:", error);
    throw error; // Re-throw error to handle it in the caller
  }
};

function ProductBrowser() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null); // State to track errors

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const products = await fetchProducts();
        setProducts(products);
      } catch (error) {
        setError(error.message); // Set error message
      } finally {
        setLoading(false);
      }
    };

    loadProducts();
  }, []);

  useEffect(() => {
    console.log("Products state updated:", products); // Debug log to check products state
  }, [products]);

  const addToCart = async (productId) => {
    try {
      const response = await fetch("http://localhost:3000/api/order", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ productId }),
      });
      if (!response.ok) {
        throw new Error(
          `Failed to add product to cart: ${response.statusText}`
        );
      }
      console.log("Product added to cart successfully");
      // You can handle success (e.g., show a success message)
    } catch (error) {
      console.error("Error adding product to cart:", error);
      // Handle error (e.g., show an error message)
    }
  };

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>; // Display error message
  }

  return (
    <div>
      <ul>
        {products.map((product) => (
          <li key={product._id}>
            {" "}
            {/* Adjusted to use _id if MongoDB is used */}
            <p>
              <strong>Name:</strong> {product.name}
            </p>
            <p>
              <strong>Body Type:</strong> {product.bodytype}
            </p>
            <p>
              <strong>Color:</strong> {product.color}
            </p>
            {product.model && (
              <p>
                <strong>Model:</strong> {product.model}
              </p>
            )}
            {product.price != null && (
              <p>
                <strong>Price:</strong> ${product.price}
              </p>
            )}
            <button onClick={() => addToCart(product._id)}>Add to Cart</button>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default ProductBrowser;
