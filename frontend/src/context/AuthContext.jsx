import React, { createContext, useContext, useState, useEffect } from "react";
import { usePopup } from "../components/PopupContext";

const AuthContext = createContext();

export const useAuth = () => useContext(AuthContext);

export const AuthProvider = ({ children }) => {
  const [isLogin, setIsLogin] = useState(false);
  const [role, setRole] = useState(null);
  const [vaiTro, setVaiTro] = useState(null);
  const [loading, setLoading] = useState(true);
  const popup = usePopup();

  useEffect(() => {
    const token = localStorage.getItem("token");
    const roleLS = localStorage.getItem("role");
    const vaiTroLS = localStorage.getItem("vaiTro");
    setIsLogin(!!token);
    setRole(roleLS);
    setVaiTro(vaiTroLS);
    setLoading(false);
  }, []);

  const login = (token, role, vaiTro) => {
    localStorage.setItem("token", token);
    if (role) localStorage.setItem("role", role);
    if (vaiTro) localStorage.setItem("vaiTro", vaiTro);
    setIsLogin(true);
    setRole(role);
    setVaiTro(vaiTro);
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("role");
    localStorage.removeItem("vaiTro");
    setIsLogin(false);
    popup("Đăng xuất thành công!", "success");
    setRole(null);
    setVaiTro(null);
  };

  if (loading) return null;

  return (
    <AuthContext.Provider value={{ isLogin, login, logout, role, vaiTro }}>
      {children}
    </AuthContext.Provider>
  );
};
