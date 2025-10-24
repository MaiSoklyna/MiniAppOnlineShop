import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { showMainButton, hideMainButton, tg } from '../services/telegram';

const CartContext = createContext();

export const CartProvider = ({ children }) => {
  const [cart, setCart] = useState([]);

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    
    // Show haptic feedback
    tg.HapticFeedback.impactOccurred('medium');
  };

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId, quantity) => {
    if (quantity === 0) {
      removeFromCart(productId);
      return;
    }
    setCart(prev => 
      prev.map(item => 
        item.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const getTotalPrice = useCallback(() => {
    return cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
  }, [cart]);

  useEffect(() => {
    if (cart.length > 0) {
      showMainButton(
        `Checkout $${getTotalPrice().toFixed(2)}`,
        () => {
          // Handle checkout
          const orderData = JSON.stringify({ cart, total: getTotalPrice() });
          tg.sendData(orderData);
        }
      );
    } else {
      hideMainButton();
    }
  }, [cart, getTotalPrice]);

  return (
    <CartContext.Provider value={{
      cart,
      addToCart,
      removeFromCart,
      updateQuantity,
      getTotalPrice
    }}>
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => useContext(CartContext);
