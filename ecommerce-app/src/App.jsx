import React, { useState } from "react";
import ProductCard from "./components/ProductCard";
import CartList from "./components/CartList";
import { useLocalStorage } from "./hooks/useLocalStorage";

const initialProducts = [
  { id: 1, name: "Laptop", category: "Electronics", price: 1200 },
  { id: 2, name: "Shoes", category: "Fashion", price: 80 },
  { id: 3, name: "Watch", category: "Accessories", price: 150 },
  { id: 4, name: "Headphones", category: "Electronics", price: 200 },
  { id: 5, name: "Jacket", category: "Fashion", price: 100 },
];

const App = () => {
  const [products, setProducts] = useState(initialProducts);
  const [cart, setCart] = useLocalStorage("cartItems", []);
  const [filterCategory, setFilterCategory] = useState("all");

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  const filteredProducts = products.filter(product => 
    filterCategory === "all" ? true : product.category === filterCategory
  );

  return (
    <div style={{ padding: "20px", maxWidth: "600px", margin: "auto" }}>
      <h1>Ecommerce Product List</h1>
      <div style={{ marginBottom: "20px" }}>
        <button onClick={() => setFilterCategory("all")}>All</button>
        <button onClick={() => setFilterCategory("Electronics")} style={{ marginLeft: "5px" }}>Electronics</button>
        <button onClick={() => setFilterCategory("Fashion")} style={{ marginLeft: "5px" }}>Fashion</button>
        <button onClick={() => setFilterCategory("Accessories")} style={{ marginLeft: "5px" }}>Accessories</button>
      </div>
      {filteredProducts.map(product => (
        <ProductCard key={product.id} product={product} addToCart={addToCart} />
      ))}
      <CartList cart={cart} />
    </div>
  );
};

export default App;
