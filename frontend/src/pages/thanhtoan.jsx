import React, { useEffect, useState } from "react";
import { usePopup } from "../components/PopupContext";
import { useNavigate } from "react-router-dom";
import API from "../services/api";
import Footer from "../components/Footer";
import { getCustomerDetail } from "../services/customer";

const THANHTOAN_PAYMENT_METHODS = [
  { value: "cash", label: "Tiền mặt" },
  { value: "vnpay", label: "Thanh toán VNPay" },
];

const Thanhtoan = () => {
  const [customer, setCustomer] = useState({ HoTen: "", DiaChi: "", SoDienThoai: "" });
  const [email, setEmail] = useState("");
  const [cart, setCart] = useState([]);
  const [payment, setPayment] = useState("cash");
  const navigate = useNavigate();

  useEffect(() => {
    const fetchData = async () => {
      const userId = localStorage.getItem("customerId");
      if (userId) {
        // Lấy thông tin khách hàng
        const info = await getCustomerDetail(userId);
        if (info) setCustomer({ HoTen: info.HoTen || "", DiaChi: info.DiaChi || "", SoDienThoai: info.SoDienThoai || "" });
        // Lấy email từ tài khoản
        try {
          const res = await API.get(`/auth/me`);
          setEmail(res.data.Email || "");
        } catch {}
      }
      // Lấy giỏ hàng
      const MaGH = localStorage.getItem("MaGH");
      if (MaGH) {
        try {
          const res = await API.get(`/giohang/gio/${MaGH}`);
          setCart(res.data);
        } catch {}
      }
    };
    fetchData();
  }, []);

  const total = cart.reduce((sum, item) => {
    if (item && item.MaSP && typeof item.MaSP.GiaBan === "number") {
      return sum + Math.round(Number(item.MaSP.GiaBan) * Number(item.SoLuong));
    }
    return sum;
  }, 0);

  const popup = usePopup();
  const handleOrder = async (e) => {
    e.preventDefault();
    try {
      // Lấy đúng _id của KhachHang
      const MaKH = localStorage.getItem("customerId");
      const MaGH = localStorage.getItem("MaGH");
      // Chuẩn bị dữ liệu sản phẩm cho chi tiết đơn hàng
      const items = cart.map(item => ({
        MaSP: item.MaSP?._id,
        SoLuong: item.SoLuong,
        DonGia: item.MaSP?.GiaBan
      }));
      const orderData = {
        MaKH,
        items,
        PhuongThucThanhToan: payment,
        MaGH
      };
      console.log("orderData gửi lên:", orderData);
      if (payment === "vnpay") {
        // Gọi API backend tạo link thanh toán VNPay
        const res = await API.post("/don-hang/thanh-toan-vnpay", orderData);
        if (res.data && res.data.vnpUrl) {
          window.location.href = res.data.vnpUrl;
          return;
        } else {
          popup("Không lấy được link thanh toán VNPay!", "error");
          return;
        }
      }
      // Gửi API tạo đơn hàng + chi tiết đơn hàng cho các phương thức khác
      await API.post("/don-hang/thanh-toan", orderData);
      // Sau khi đặt hàng thành công, cập nhật lại giỏ hàng trên UI
      if (MaGH) {
        try {
          const res = await API.get(`/giohang/gio/${MaGH}`);
          setCart(res.data);
        } catch {}
      }
      popup("Đặt hàng thành công!", "success");
      navigate("/donhang");
    } catch (error) {
      popup("Đặt hàng thất bại!", "error");
      console.error(error);
    }
  };

  return (
    <>
      <div className="min-h-screen bg-white text-black p-8">
        <h2 className="text-4xl font-extrabold mb-8 text-center border-b-4 border-black pb-4">Thanh toán</h2>
        <div className="flex flex-col md:flex-row gap-8 max-w-5xl mx-auto">
          {/* Thông tin khách hàng */}
          <form onSubmit={handleOrder} className="w-full md:w-1/2 bg-white border-2 border-black rounded-lg p-6 mb-8 md:mb-0">
            <h3 className="text-2xl font-bold mb-4">Thông tin khách hàng</h3>
            <div className="mb-3">
              <label className="block font-semibold mb-1">Họ tên</label>
              <input type="text" className="w-full p-2 rounded border-2 border-black" value={customer.HoTen} onChange={e => setCustomer({ ...customer, HoTen: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold mb-1">Địa chỉ</label>
              <input type="text" className="w-full p-2 rounded border-2 border-black" value={customer.DiaChi} onChange={e => setCustomer({ ...customer, DiaChi: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold mb-1">Số điện thoại</label>
              <input type="text" className="w-full p-2 rounded border-2 border-black" value={customer.SoDienThoai} onChange={e => setCustomer({ ...customer, SoDienThoai: e.target.value })} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold mb-1">Email</label>
              <input type="email" className="w-full p-2 rounded border-2 border-black" value={email} onChange={e => setEmail(e.target.value)} required />
            </div>
            <div className="mb-3">
              <label className="block font-semibold mb-1">Hình thức thanh toán</label>
              <div className="flex gap-4 mt-2">
                {THANHTOAN_PAYMENT_METHODS.map(m => (
                  <label key={m.value} className="flex items-center gap-2">
                    <input type="radio" name="payment" value={m.value} checked={payment === m.value} onChange={e => setPayment(e.target.value)} />
                    {m.label}
                  </label>
                ))}
              </div>
            </div>
            <button type="submit" className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition border-2 border-black">Đặt hàng</button>
          </form>
          {/* Sản phẩm thanh toán */}
          <div className="w-full md:w-1/2 bg-white border-2 border-black rounded-lg p-6">
            <h3 className="text-2xl font-bold mb-4">Sản phẩm thanh toán</h3>
            {cart.length === 0 ? (
              <p className="text-gray-500">Không có sản phẩm nào trong giỏ hàng.</p>
            ) : (
              <ul className="divide-y divide-black">
                {cart.map(item => (
                  <li key={item._id} className="py-3 flex justify-between items-center">
                    <div className="flex items-center gap-3">
                      {item.MaSP?.HinhAnhURL && item.MaSP.HinhAnhURL.trim() !== "" ? (
                        <img
                          src={item.MaSP.HinhAnhURL}
                          alt={item.MaSP?.TenSP || ""}
                          className="w-14 h-14 object-cover rounded border border-black"
                        />
                      ) : (
                        <img
                          src="/no-image.png"
                          alt="No Image"
                          className="w-14 h-14 object-cover rounded border border-black"
                        />
                      )}
                      <div>
                        <div className="font-semibold">{item.MaSP?.TenSP || "Không có tên"}</div>
                        <div className="text-sm text-gray-500">SL: {item.SoLuong}</div>
                      </div>
                    </div>
                    <div className="font-bold text-yellow-600">{typeof item.MaSP?.GiaBan === 'number' ? (item.MaSP.GiaBan * item.SoLuong).toLocaleString() : '0'} ₫</div>
                  </li>
                ))}
              </ul>
            )}
            <div className="flex justify-between text-lg font-bold mt-6">
              <span>Tổng cộng:</span>
              <span className="text-yellow-600">{total.toLocaleString()} ₫</span>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Thanhtoan;
