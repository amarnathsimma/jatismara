"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
} from "react";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);

  // Load cart safely
  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("cart");

      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);

        // Ensure array format
        if (Array.isArray(parsedCart)) {
          setCart(parsedCart);
        } else {
          localStorage.removeItem("cart");
        }
      }
    } catch (error) {
      console.log("LocalStorage Error:", error);
      localStorage.removeItem("cart");
    }
  }, []);

  // Save cart
  useEffect(() => {
    localStorage.setItem("cart", JSON.stringify(cart));
  }, [cart]);

  // Add product
 // Add product
const addToCart = (product) => {
  setCart((prev) => {
    const existingItem = prev.find(
      (item) => item._id === product._id
    );

    // If already exists → increase quantity
    if (existingItem) {
      return prev.map((item) =>
        item._id === product._id
          ? {
              ...item,
              quantity: item.quantity + 1,
            }
          : item
      );
    }

    // New item
    return [
      ...prev,
      {
        ...product,
        quantity: 1,
      },
    ];
  });
};

// Increase quantity
const increaseQuantity = (_id) => {
  setCart((prev) =>
    prev.map((item) =>
      item._id === _id
        ? {
            ...item,
            quantity: item.quantity + 1,
          }
        : item
    )
  );
};

// Decrease quantity
const decreaseQuantity = (_id) => {
  setCart((prev) =>
    prev
      .map((item) =>
        item._id === _id
          ? {
              ...item,
              quantity: item.quantity - 1,
            }
          : item
      )
      .filter((item) => item.quantity > 0)
  );
};
  // Remove single item only
 const removeFromCart = (id) => {
  setCart((prev) =>
    prev.filter((item) => item.id !== id)
  );
};

  return (
    <CartContext.Provider
  value={{
  cart,
  setCart,
  addToCart,
  removeFromCart,
  increaseQuantity,
  decreaseQuantity,
}}
>
    
      {children}
    </CartContext.Provider>
  );
}

export const useCart = () => useContext(CartContext);