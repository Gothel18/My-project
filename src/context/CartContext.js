
import React, { createContext, useContext, useState } from 'react';

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  
  const addToCart = (item) => {
  setCart(prevCart => {
    const existingItem = prevCart.find(cartItem => cartItem.id === item.id);
    if (existingItem) {
      return prevCart.map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity + 1 }
          : cartItem
      );
    } else {
      return [...prevCart, { ...item, quantity: 1 }];
    }
  });
};

const decreaseQty = (item) => {
  setCart(prevCart => {
    return prevCart
      .map(cartItem =>
        cartItem.id === item.id
          ? { ...cartItem, quantity: cartItem.quantity - 1 }
          : cartItem
      )
      .filter(cartItem => cartItem.quantity > 0); // Automatically removes when qty is 0
  });
};

const removeFromCart = (item) => {
  setCart(prevCart =>
    prevCart.filter(cartItem => cartItem.id !== item.id)
  );
};

  const clearCart = () => setCart([]);

  return (
    <CartContext.Provider value={{ cart, addToCart, removeFromCart, decreaseQty, clearCart }}>
      {children}
    </CartContext.Provider>
  );
};
