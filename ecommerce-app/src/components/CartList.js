import React from "react";

const CartList = ({ cart }) => {
  const totalPrice = cart.reduce((sum, item) => sum + item.price, 0);

  return (
    <div style={{ marginTop: "20px" }}>
      <h2>Cart Items</h2>
      {cart.length === 0 ? (
        <p>No items in cart</p>
      ) : (
        <>
          {cart.map((item, index) => (
            <div key={index} style={{ border: "1px solid gray", padding: "10px", marginBottom: "10px" }}>
              <p>{item.name} - ${item.price.toFixed(2)}</p>
            </div>
          ))}
          <h3>Total Price: ${totalPrice.toFixed(2)}</h3>
        </>
      )}
    </div>
  );
};

export default CartList;
