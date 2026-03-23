import React, { createContext, useContext, useState, useEffect } from "react";
import API from "../services/api";

const CartContext = createContext();

export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  const [cartCount, setCartCount] = useState(0);

  // Hàm cập nhật số lượng giỏ hàng
  const updateCartCount = async () => {
    try {
      const MaGH = localStorage.getItem("MaGH");
      if (!MaGH) {
        setCartCount(0);
        return;
      }
      const res = await API.get(`/giohang/gio/${MaGH}`);
      const items = res.data;
      let total = 0;
      if (Array.isArray(items)) {
        total = items.reduce((sum, item) => sum + (item.SoLuong || 0), 0);
      }
      setCartCount(total);
    } catch {
      setCartCount(0);
    }
  };

  useEffect(() => {
    updateCartCount();
  }, []);

  return (
    <CartContext.Provider value={{ cartCount, updateCartCount }}>
      {children}
    </CartContext.Provider>
  );
};
