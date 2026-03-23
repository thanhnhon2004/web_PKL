import React, { useState } from "react";
import { usePopup } from "../components/PopupContext";
import { Link } from "react-router-dom";
import API from "../services/api";

const Register = () => {

  const [form, setForm] = useState({
    email: "",
    password: "",
    hoTen: "",
    soDienThoai: "",
    diaChi: ""
  });


  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const popup = usePopup();
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await API.post("/auth/register", form);
      popup(res.data.message || "Đăng ký thành công. Bạn có thể đăng nhập!", "success");
      setForm({
        email: "",
        password: "",
        hoTen: "",
        soDienThoai: "",
        diaChi: ""
      });
    } catch (error) {
      popup(error.response?.data?.message || "Có lỗi xảy ra", "error");
    }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 bg-cover bg-center">
      <div className="bg-white/90 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Đăng ký</h2>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-gray-700">Họ tên</label>
            <input type="text" name="hoTen" value={form.hoTen} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nhập họ tên..." />
          </div>
          <div>
            <label className="block text-gray-700">Email</label>
            <input type="email" name="email" value={form.email} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nhập email..." />
          </div>
          <div>
            <label className="block text-gray-700">Số điện thoại</label>
            <input type="text" name="soDienThoai" value={form.soDienThoai} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nhập số điện thoại..." />
          </div>
          <div>
            <label className="block text-gray-700">Địa chỉ</label>
            <input type="text" name="diaChi" value={form.diaChi} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nhập địa chỉ..." />
          </div>
          <div>
            <label className="block text-gray-700">Mật khẩu</label>
            <input type="password" name="password" value={form.password} onChange={handleChange} className="w-full px-4 py-2 border rounded-lg" placeholder="Nhập mật khẩu..." />
          </div>
          <button type="submit" className="w-full bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600">Đăng ký</button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Đã có tài khoản?
          <Link to="/dangnhap" className="text-yellow-600 hover:underline">Đăng nhập</Link>
        </p>
      </div>
    </div>
  );
};

export default Register;