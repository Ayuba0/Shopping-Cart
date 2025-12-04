import { useState, useEffect } from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/navbar";
import Cart from "./components/Cart";
import ProductList from "./components/ProductList";
import ProductDetails from "./components/ProductDetails";
import './App.css';


function App() {
  const [cartItems, setCartItems] = useState(() => {
    const savedCart = localStorage.getItem("bips-cart");
    return savedCart ? JSON.parse(savedCart) : [];
  });

  useEffect(() => {
    localStorage.setItem("bips-cart", JSON.stringify(cartItems));
  }, [cartItems])

  const handleAddToCart = (product) => {
    const itemInCart = cartItems.find((item) => item.id === product.id);

    if (itemInCart) {
      const updatedCart = cartItems.map((item) =>
        item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
      );
      setCartItems(updatedCart);
    } else {
      setCartItems([...cartItems, { ...product, quantity: 1 }]);
    }
  };

  const handleRemoveFromCart = (productToRemove) => {
    const itemInCart = cartItems.find((item) => item.id === productToRemove.id);

    if (itemInCart.quantity === 1) {
      setCartItems(cartItems.filter((item) => item.id !== productToRemove.id));
    } else {
      const updatedCart = cartItems.map((item) =>
        item.id === productToRemove.id
          ? { ...item, quantity: item.quantity - 1 }
          : item
      );
      setCartItems(updatedCart);
    }
  };
  const handleClearCart = () =>{
    setCartItems([]);
  }

  return (
    <Router>
      <Navbar cartCount={cartItems.reduce((sum, item) => sum + item.quantity, 0)} />
      <Routes>
        <Route path="/" element={<ProductList onAddToCart={handleAddToCart} />} />
        <Route path="/cart" element={<Cart cartItems={cartItems} onRemoveFromCart={handleRemoveFromCart} onClearCart={handleClearCart} />} />
        <Route path="/product/:id" element={<ProductDetails onAddToCart={handleAddToCart} />} />
      </Routes>
    </Router>
  );
}

export default App;
