// Product.js
import React from "react";

function Product({ id, name, price }) {
  return (
    <div className="product">
      <h3>{name}</h3>
      <p>Price: ${price}</p>
    </div>
  );
}

export default Product;
