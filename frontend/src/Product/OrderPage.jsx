import React, { useState, useEffect } from "react";
import axios from "axios";

function OrderPage() {
  const [order, setOrder] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    const fetchOrder = async () => {
      try {
        const response = await axios.get("http://localhost:3000/api/orders");
        setOrder(response.data);
      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    };

    fetchOrder();
  }, []);

  useEffect(() => {
    // Check if the user is logged in (you can implement your own logic here)
    const checkLoginStatus = () => {
      const token = localStorage.getItem("accessToken");
      setIsLoggedIn(!!token); // Set isLoggedIn to true if token exists, false otherwise
    };

    checkLoginStatus();
  }, []);

  if (!isLoggedIn) {
    return (
      <div>
        <h2>Your Orders</h2>
        <p>Please log in to view your orders.</p>
        {/* You can add login/signup buttons or links here */}
      </div>
    );
  }

  if (loading) {
    return <p>Loading...</p>;
  }

  if (error) {
    return <p>Error: {error}</p>;
  }

  return (
    <div>
      <h2>Your Orders</h2>
      <ul>
        {order.map((item) => (
          <li key={item._id}>
            <p>Product: {item.productName}</p>
            {/* Add any other information you want to display */}
            {/* Add a button to remove the product from the order */}
            {/* Example: <button onClick={() => removeFromOrder(item._id)}>Remove</button> */}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default OrderPage;
