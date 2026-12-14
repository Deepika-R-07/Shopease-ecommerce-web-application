import { createContext, useContext, useEffect, useState } from "react";

const CartContext = createContext(null);

export function CartProvider({ children }) {
  const [items, setItems] = useState(() => {
    try { return JSON.parse(localStorage.getItem("shopease_cart")) || []; }
    catch { return []; }
  });

  useEffect(() => localStorage.setItem("shopease_cart", JSON.stringify(items)), [items]);

  function addToCart(product, quantity = 1) {
    setItems(current => {
      const found = current.find(item => item._id === product._id);
      if (found) {
        return current.map(item => item._id === product._id
          ? { ...item, quantity: Math.min(item.quantity + quantity, Number(item.stock) || 99) }
          : item);
      }
      return [...current, { ...product, quantity: Math.min(quantity, Number(product.stock) || 99) }];
    });
  }

  function updateQuantity(id, quantity) {
    if (quantity < 1) return removeFromCart(id);
    setItems(current => current.map(item => item._id === id
      ? { ...item, quantity: Math.min(quantity, Number(item.stock) || 99) }
      : item));
  }

  function removeFromCart(id) {
    setItems(current => current.filter(item => item._id !== id));
  }

  function clearCart() { setItems([]); }

  const count = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + Number(item.price) * item.quantity, 0);

  return (
    <CartContext.Provider value={{ items, count, subtotal, addToCart, updateQuantity, removeFromCart, clearCart }}>
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);