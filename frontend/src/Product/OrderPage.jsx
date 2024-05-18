import React, { useState, useEffect } from "react";
import Cookies from "js-cookie";
import "bootstrap/dist/css/bootstrap.min.css";
import "./OrderPage.css";

function OrderPage() {
  const [orders, setOrders] = useState([]);
  const [error, setError] = useState(null);

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    try {
      const token = Cookies.get("token");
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
      const token = Cookies.get("token");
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
        fetchOrders();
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
    <div className="order-page">
      <h1 style={{ color: "white" }}>Your Orders</h1>
      {error && <p className="error">{error}</p>}
      <div className="container">
        <div className="row">
          {orders.map((order) => (
            <div key={order._id} className="col-md-4">
              <div className="card order-card">
                <div className="card-body">
                  <h5 className="card-title">Order ID: {order._id}</h5>
                  {order.products.map((product) => (
                    <div key={product.productId} className="product">
                      <div className="product-details">
                        <p className="product-id">
                          Product ID: {product.productId}
                        </p>
                        Car name
                        <p className="product-name">{product.productName}</p>
                      </div>
                      <button
                        className="btn btn-danger"
                        onClick={() =>
                          deleteProduct(order._id, product.productId)
                        }>
                        Cancel Order
                      </button>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default OrderPage;
