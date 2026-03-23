
import React from "react";
import { Link } from "react-router-dom";
import Logo from "/logo.jpg";
import { UserIcon } from "@heroicons/react/24/outline";
import { useAuth } from "../context/AuthContext.jsx";
import { useCart } from "../context/CartContext.jsx";


function Navbar() {
  const { isLogin, logout, role } = useAuth();
  const { cartCount } = useCart();

  const handleLogout = () => {
    logout();
  };

  return (
    <nav className="flex items-center justify-between px-6 py-3 bg-white/20 backdrop-blur-sm border border-black sticky top-0 w-full shadow-md z-50">

      {/* Logo */}
      <div className="flex items-center">
        <img src={Logo} alt="Logo" className="w-10 h-10 rounded-full mr-3 border border-black"/>
        <span className="font-bold text-black">TENOR</span>
      </div>

      {/* Menu */}
      <ul className="flex space-x-6  px-4 py-1">
        <li><Link to="/" className="text-black font-semibold px-3 py-1 border border-black rounded hover:bg-black hover:text-white transition">Home</Link></li>
        <li><Link to="/shop" className="text-black font-semibold px-3 py-1 border border-black rounded hover:bg-black hover:text-white transition">Shop</Link></li>
        <li><Link to="/service" className="text-black font-semibold px-3 py-1 border border-black rounded hover:bg-black hover:text-white transition">Services</Link></li>
        <li><Link to="/contact" className="text-black font-semibold px-3 py-1 border border-black rounded hover:bg-black hover:text-white transition">Contact</Link></li>
      </ul>

      {/* Right */}
      <div className="flex items-center space-x-4">

        {/* Quản lý (Admin) */}
        {isLogin && role === "Admin" && (
          <Link to="/admin" className="text-black hover:text-blue-500 font-semibold border border-black rounded px-3 py-1">Quản lý</Link>
        )}

        {/* Cart */}
        <Link to="/giohang" className="relative">
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-6 w-6 text-black hover:text-blue-500"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7a1 1 0 00.9 1.3h12.45M7 13h10m-6 8a1 1 0 100-2 1 1 0 000 2zm6 0a1 1 0 100-2 1 1 0 000 2z" />
          </svg>
          {cartCount > 0 && (
            <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full px-1">
              {cartCount}
            </span>
          )}
        </Link>

        {/* LOGIN OR USER */}
        {!isLogin ? (
          <p>
            <Link to="/dangnhap" className="text-black hover:text-blue-500">
              đăng nhập
            </Link> / 
            <Link to="/dangki" className="text-black hover:text-blue-500">
              đăng kí
            </Link>
          </p>
        ) : (
          <div className="relative group">
            {/* icon user */}
            <UserIcon className="w-6 h-6 text-black hover:text-blue-500"/>
            {/* dropdown */}
            <div className="absolute right-0 mt-2 w-40 bg-white shadow-lg rounded-md
            opacity-0 group-hover:opacity-100 transition">
              <Link
                to="/taikhoan"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Tài khoản
              </Link>
              <Link
                to="/donhang"
                className="block px-4 py-2 hover:bg-gray-100"
              >
                Đơn hàng
              </Link>
              <button
                onClick={handleLogout}
                className="block w-full text-left px-4 py-2 hover:bg-gray-100"
              >
                Đăng xuất
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;