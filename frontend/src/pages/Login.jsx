import React, { useState } from "react";
import { usePopup } from "../components/PopupContext";
import { Link, useNavigate } from "react-router-dom";
import API from "../services/api";
import { jwtDecode } from "jwt-decode";
import { useAuth } from "../context/AuthContext.jsx";
import { getCustomerByAccount } from "../services/customer";
import { getAdminInfo } from "../services/admin";
const Login = () => {
  const { login } = useAuth();

    const [email,setEmail] = useState("")
  const [password,setPassword] = useState("")
const navigate = useNavigate();
  const popup = usePopup();
  const handleLogin = async (e) => {
                                    //Nó nhận tham số e (event) từ form khi người dùng bấm nút submit.
    e.preventDefault() //Ngăn chặn hành vi mặc định của form (tải lại trang khi submit).
    try{
      const res = await API.post("/auth/login",{
        email,
        password
      })
      
      popup(res.data.message, "success")
        
      // lưu token
      localStorage.setItem("token",res.data.token)
      const token = res.data.token;
      const decoded = jwtDecode(token);
      localStorage.setItem("userId", decoded.id)
      let role = decoded.role;
      let vaiTro = null;
      if (role === "Admin") {
        const admin = await getAdminInfo(decoded.id);
        console.log("DEBUG admin:", admin); // log để kiểm tra giá trị trả về
        if (admin && admin.VaiTro) {
          vaiTro = admin.VaiTro;
        }
        // Luôn lưu vaiTro (kể cả khi null) để tránh lỗi
        localStorage.setItem("vaiTro", vaiTro || "");
      } else if (role === "KhachHang") {
        const customer = await getCustomerByAccount(decoded.id);
        if (customer && customer._id) {
          localStorage.setItem("customerId", customer._id);
        }
      }
      localStorage.setItem("role", role);
      login(token, role, vaiTro); // cập nhật trạng thái đăng nhập toàn app
      // chuyển trang sản phẩm
      navigate("/shop")
    }catch(error){
      popup(error.response?.data?.message || "Đăng nhập thất bại", "error")
    }

  }
  return (
    <div className="flex items-center justify-center min-h-screen bg-black bg-cover bg-center" style={{ backgroundImage: "url('/images/motorcycle-bg.jpg')" }}>
      <div className="bg-white/90 p-8 rounded-lg shadow-lg w-full max-w-md">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">Đăng nhập</h2>
        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-gray-700">Email</label>
            <input type="email" onChange={(e)=>setEmail(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="Nhập email..." />
          </div>
          <div>
            <label className="block text-gray-700">Mật khẩu</label>
            <input type="password" onChange={(e)=>setPassword(e.target.value)} className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-yellow-500" placeholder="Nhập mật khẩu..." />
          </div>
          <div className="flex items-center justify-between">
            <label className="flex items-center text-gray-600">
              <input type="checkbox" className="mr-2" /> Ghi nhớ đăng nhập
            </label>
            <a href="#" className="text-yellow-600 hover:underline">Quên mật khẩu?</a>
          </div>
          
          <button type="submit" className="w-full bg-yellow-500 text-white py-2 rounded-lg font-semibold hover:bg-yellow-600 transition">Đăng nhập</button>
        </form>
        <p className="text-center text-gray-600 mt-4">
          Chưa có tài khoản? <Link to="/dangki" className="text-yellow-600 hover:underline">
    Đăng ký ngay
  </Link>
        </p>
      </div>
    </div>
  );
};

export default Login;
