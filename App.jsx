
import React from "react";
import "./App.css";

function App() {
  return (
    <div className="container">

      <h2>Online Shopping</h2>
      <p className="subtitle">Available Products</p>

      <div className="product-container">

        <div className="product">
          <h3>Laptop</h3>
          <hr />
          <p>Brand: HP</p>
          <h3>₹45,000</h3>
          <p>Electronics</p>
        </div>

        <div className="product">
          <h3>Mobile</h3>
          <hr />
          <p>Brand: Samsung</p>
          <h3>₹25,000</h3>
          <p>Electronics</p>
        </div>

        <div className="product">
          <h3>Headphones</h3>
          <hr />
          <p>Brand: Boat</p>
          <h3>₹1,500</h3>
          <p>Accessories</p>
        </div>

      </div>

    </div>
  );
}

export default App;
