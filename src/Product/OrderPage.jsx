import React, { useState, useEffect } from "react";
import Cookies from "js-cookie"; // Importing js-cookie for consistent usage

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null); // State to handle errors

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = Cookies.get("token"); // Using Cookies to get the token
      if (!token) {
        setError("No authorization token found");
        return;
      }
      const response = await fetch("http://localhost:3000/api/order", {
        method: "GET",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });
      if (response.ok) {
        const ordersData = await response.json();
        setOrders(ordersData);
      } else {
        setError("Failed to fetch orders");
        console.error("Failed to fetch orders:", response.statusText);
      }
    } catch (error) {
      setError("Error fetching orders");
      console.error("Error fetching orders:", error);
    }
  };

  const deleteProduct = async (orderId, productId) => {
    try {
      const token = Cookies.get("token"); // Using Cookies to get the token
      if (!token) {
        setError("No authorization token found");
        return;
      }
      const response = await fetch("http://localhost:3000/api/order", {
        method: "DELETE",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
        body: JSON.stringify({ orderId, productId }),
      });
      if (response.ok) {
        const result = await response.json();
        console.log(result.message);
        fetchOrders(); // Refresh orders after deletion
      } else {
        setError("Failed to delete product");
        console.error("Failed to delete product:", response.statusText);
      }
    } catch (error) {
      setError("Error deleting product");
      console.error("Error deleting product:", error);
    }
  };

  return (
    <div>
      <h1>Your Orders</h1>
      {error && <p className="error">{error}</p>}
      {orders.map((order) => (
        <div key={order._id}>
          <p>Order ID: {order._id}</p>
          {order.products.map((product) => (
            <div key={product.productId}>
              <p>
                {product.productName}{" "}
                <button
                  onClick={() => deleteProduct(order._id, product.productId)}>
                  Delete
                </button>
              </p>
            </div>
          ))}
        </div>
      ))}
    </div>
  );
}

export default OrderPage;
