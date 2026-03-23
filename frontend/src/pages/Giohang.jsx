
import React, { useState, useEffect } from "react";
import { usePopup } from "../components/PopupContext";
import API from "../services/api";
import Footer from "../components/Footer";
import { getCustomerDetail } from "../services/customer";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext.jsx";
import { useAuth } from "../context/AuthContext.jsx";

const Giohang = () => {
  const navigate = useNavigate();
  const { updateCartCount } = useCart();
  const { isLogin } = useAuth();
  const [items, setItems] = useState([]);
  const [customer, setCustomer] = useState({ HoTen: "", SoDienThoai: "", DiaChi: "" });
    // Lấy thông tin khách hàng khi vào trang
    useEffect(() => {
      if (!isLogin) {
        navigate("/dangnhap");
        return;
      }
      const fetchCustomer = async () => {
        const MaKH = localStorage.getItem("customerId");
        if (MaKH) {
          const info = await getCustomerDetail(MaKH);
          if (info) {
            setCustomer({
              HoTen: info.HoTen || "",
              SoDienThoai: info.SoDienThoai || "",
              DiaChi: info.DiaChi || ""
            });
          }
        }
      };
      fetchCustomer();
    }, [isLogin, navigate]);

    // Tính tổng giá trị giỏ hàng
    const total = items.reduce((sum, item) => {
      if (item && item.MaSP && typeof item.MaSP.GiaBan === 'number') {
        return sum + item.MaSP.GiaBan * item.SoLuong;
      }
      return sum;
    }, 0);

    // Tăng số lượng
    const handleIncrease = async (id) => {
      try {
        const res = await API.put(`/giohang/tang/${id}`);
        setItems(items.map(item => item._id === id ? { ...item, SoLuong: res.data.SoLuong } : item));
        updateCartCount();
      } catch (error) {
        console.log(error);
      }
    };

    // Giảm số lượng
    const handleDecrease = async (id) => {
      try {
        const res = await API.put(`/giohang/giam/${id}`);
        if (res.data && res.data.SoLuong !== undefined) {
          setItems(items.map(item => item._id === id ? { ...item, SoLuong: res.data.SoLuong } : item));
        } else {
          // Nếu đã xóa khỏi giỏ
          setItems(items.filter(item => item._id !== id));
        }
        updateCartCount();
      } catch (error) {
        console.log(error);
      }
    };
  const popup = usePopup();
  useEffect(()=>{
    const fetchCart = async ()=>{
      try{
        const MaGH = localStorage.getItem("MaGH")
        const res = await API.get(`/giohang/gio/${MaGH}`)
        setItems(res.data)
      }catch(error){
        popup(error.response?.data?.message || "Lỗi khi tải giỏ hàng!", "error");
        console.log(error)
      }
  }
  fetchCart()
},[])
const handleRemove = async (id) => {
  try {
    await API.delete(`/giohang/item/${id}`);
    setItems(items.filter(item => item._id !== id));
    updateCartCount();
  } catch (error) {
    console.log(error);
  }
};
// ...existing code...
  return (
    <>

    <div className="min-h-screen bg-white text-gray-900 p-8">
      <h2 className="text-5xl font-extrabold mb-10 text-center text-black border-b-4 border-black pb-6">GIỎ HÀNG</h2>

      {items.length === 0 ? (
        <p className="text-gray-500 text-center text-xl">Giỏ hàng trống</p>
      ) : (
        <div className="flex flex-col md:flex-row gap-8 mt-8">
          {/* Sản phẩm */}
          <div className="w-full md:w-2/3">
            <div className="overflow-x-auto border-2 border-black rounded-lg bg-white">
              <table className="min-w-full text-gray-900">
                <thead>
                  <tr className="border-b-2 border-black bg-white">
                    <th className="py-3 px-4 text-left">Product</th>
                    <th className="py-3 px-4 text-center">Quantity</th>
                    <th className="py-3 px-4 text-right">Total Price</th>
                    <th className="py-3 px-4 text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {items.map((item) => (
                    <tr key={item._id} className="border-b border-black hover:bg-gray-100">
                      <td className="py-3 px-4 flex items-center">
                        <img
                          src={item.MaSP?.HinhAnhURL && item.MaSP.HinhAnhURL.trim() !== "" ? item.MaSP.HinhAnhURL : "/no-image.png"}
                          alt={item.MaSP?.TenSP || 'No Image'}
                          className="w-16 h-16 object-cover rounded mr-4 border border-black"
                        />
                        <div>
                          <div className="font-semibold">{item.MaSP?.TenSP || 'Không có tên'}</div>
                          <div className="text-sm text-gray-500">{item.MaSP?.MoTa || ''}</div>
                          <div className="text-yellow-600 font-bold mt-1">{typeof item.MaSP?.GiaBan === 'number' ? item.MaSP.GiaBan.toLocaleString() : '0'} ₫</div>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-center">
                        <div className="flex items-center justify-center">
                          <button onClick={() => handleDecrease(item._id)} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg font-bold border border-black">-</button>
                          <span className="mx-3 w-8 text-center">{item.SoLuong}</span>
                          <button onClick={() => handleIncrease(item._id)} className="w-8 h-8 rounded-full bg-gray-200 hover:bg-gray-300 text-lg font-bold border border-black">+</button>
                        </div>
                      </td>
                      <td className="py-3 px-4 text-right font-semibold text-gray-800">
                        {typeof item.MaSP?.GiaBan === 'number' ? (item.MaSP.GiaBan * item.SoLuong).toLocaleString() : '0'} ₫
                      </td>
                      <td className="py-3 px-4 text-center">
                        <button
                          onClick={() => handleRemove(item._id)}
                          className="bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded-lg border border-black"
                        >
                          Xóa
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <button className="mt-6 bg-white border-2 border-black text-black px-4 py-2 rounded-lg font-semibold hover:bg-gray-100 w-fit">&larr; Continue Shopping</button>
          </div>
          {/* Thanh toán tiền mặt khi nhận hàng */}
          <div className="w-full md:w-1/3">
            <div className="bg-white text-black p-6 rounded-lg shadow-lg border-2 border-black">
              <h3 className="text-2xl font-bold mb-4 text-black">thông tin khách hàng</h3>
              <form className="space-y-3" onSubmit={e => { e.preventDefault(); navigate("/thanhtoan"); }}>
                <div>
                  <label className="block font-semibold mb-1">Họ tên khách hàng</label>
                  <input
                    type="text"
                    className="w-full p-2 rounded bg-white border-2 border-black text-black"
                    value={customer.HoTen}
                    onChange={e => setCustomer({ ...customer, HoTen: e.target.value })}
                    placeholder="Nhập họ tên"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Số điện thoại</label>
                  <input
                    type="text"
                    className="w-full p-2 rounded bg-white border-2 border-black text-black"
                    value={customer.SoDienThoai}
                    onChange={e => setCustomer({ ...customer, SoDienThoai: e.target.value })}
                    placeholder="Nhập số điện thoại"
                  />
                </div>
                <div>
                  <label className="block font-semibold mb-1">Địa chỉ nhận hàng</label>
                  <input
                    type="text"
                    className="w-full p-2 rounded bg-white border-2 border-black text-black"
                    value={customer.DiaChi}
                    onChange={e => setCustomer({ ...customer, DiaChi: e.target.value })}
                    placeholder="Nhập địa chỉ"
                  />
                </div>
                {/* Có thể bổ sung phương thức thanh toán khác ở đây sau này (VD: VNPay) */}
                <div className="flex justify-between text-gray-700 mt-4">
                  <span>Tạm tính:</span>
                  <span>{total.toLocaleString()} ₫</span>
                </div>
                <div className="flex justify-between text-gray-700 mt-1">
                  <span>Phí vận chuyển:</span>
                  <span>0 ₫</span>
                </div>
                <div className="flex justify-between text-lg font-bold mt-2">
                  <span>Tổng cộng:</span>
                  <span className="text-yellow-600">{total.toLocaleString()} ₫</span>
                </div>
                <button type="submit" className="w-full mt-6 bg-blue-500 hover:bg-blue-600 text-white py-3 rounded-lg font-semibold transition border-2 border-black">Đặt hàng</button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
    <Footer />
    </>

  );
}
export default Giohang;
