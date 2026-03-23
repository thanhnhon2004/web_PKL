import React, { useEffect, useState } from "react";
import { usePopup } from "../components/PopupContext";
import API from "../services/api";
import Footer from "../components/Footer";
import { useAuth } from "../context/AuthContext.jsx";
import { useNavigate } from "react-router-dom";
import { getOrderDetails } from "../services/orderDetail";

const DonHangPage = () => {
  const [orders, setOrders] = useState([]);
  const [orderDetails, setOrderDetails] = useState({}); // { [orderId]: [chiTietSP, ...] }
  const [history, setHistory] = useState([]);
  const [tab, setTab] = useState("current");
  const userId = localStorage.getItem("customerId");
  const { isLogin } = useAuth();
  const navigate = useNavigate();

  useEffect(() => {
    if (!isLogin) {
      navigate("/dangnhap");
      return;
    }
    if (!userId) return;
    // Đơn hàng hiện tại (chưa hoàn thành, chưa hủy)
    API.get(`/don-hang/khach-hang/${userId}`)
      .then(async res => {
        const filtered = res.data.filter(dh => dh.TrangThai !== "DaGiao" && dh.TrangThai !== "Huy");
        setOrders(filtered);
        // Lấy chi tiết sản phẩm cho từng đơn hàng
        const detailsObj = {};
        for (const order of filtered) {
          try {
            const details = await getOrderDetails(order._id);
            detailsObj[order._id] = details;
          } catch (err) {
            // Có thể log lỗi nếu cần debug sâu hơn
          }
        }
        setOrderDetails(detailsObj);
      });
    // Lịch sử đơn hàng (đã giao, đã hủy)
    API.get(`/don-hang/lich-su/${userId}`)
      .then(async res => {
        console.log('Lịch sử đơn hàng trả về:', res.data);
        setHistory(res.data);
        // Lấy chi tiết sản phẩm cho từng đơn hàng lịch sử
        const detailsObj = {...orderDetails};
        for (const order of res.data) {
          try {
            const details = await getOrderDetails(order._id);
            detailsObj[order._id] = details;
          } catch (err) {}
        }
        setOrderDetails(detailsObj);
      });
  }, [isLogin, userId, navigate]);

  const popup = usePopup();
  const [confirmCancelId, setConfirmCancelId] = useState(null);
  const handleCancel = (id) => {
    setConfirmCancelId(id);
  };
  const doCancelOrder = async (id) => {
    await API.delete(`/don-hang/${id}`);
    popup("Đã hủy đơn hàng thành công!", "success");
    setConfirmCancelId(null);
    // Sau khi hủy, reload lại danh sách đơn hàng và lịch sử
    API.get(`/don-hang/khach-hang/${userId}`)
      .then(async res => {
        const filtered = res.data.filter(dh => dh.TrangThai !== "DaGiao" && dh.TrangThai !== "Huy");
        setOrders(filtered);
        const detailsObj = {};
        for (const order of filtered) {
          try {
            const details = await getOrderDetails(order._id);
            detailsObj[order._id] = details;
          } catch (err) {}
        }
        setOrderDetails(detailsObj);
      });
    API.get(`/don-hang/lich-su/${userId}`)
      .then(res => {
        setHistory(res.data)
      });
  };

  const renderOrder = (order, canCancel = false) => {
    return (
      <div key={order._id} className="border-2 border-black rounded-lg p-4 mb-6 bg-white">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Cột 1 */}
          <div className="flex flex-col gap-1">
            <div className="font-bold mb-1">Mã đơn hàng: {order._id}</div>
            <div>Khách hàng: {order.MaKH?.HoTen || ""}</div>
            <div>Địa chỉ: {order.MaKH?.DiaChi || ""}</div>
            <div>SĐT: {order.MaKH?.SoDienThoai || ""}</div>
            <div>Ngày đặt: {new Date(order.NgayDat).toLocaleDateString()}</div>
            <div>Dự kiến nhận: {order.TrangThai === "DangGiao" ? new Date(new Date(order.NgayDat).getTime() + 3*24*60*60*1000).toLocaleDateString() : "-"}</div>
            <div>Phương thức thanh toán: {order.PhuongThucThanhToan}</div>
          </div>
          {/* Cột 2 */}
          <div className="flex flex-col gap-1">
            <div className="font-semibold">Tình trạng: <span className="text-blue-600">{order.TrangThai}</span></div>
            <div className="mt-1">Tổng tiền: <span className="text-yellow-600 font-bold">{order.TongTien?.toLocaleString()} ₫</span></div>
            <div className="mt-2">
              <div className="font-semibold mb-2">Sản phẩm đã đặt:</div>
              {(orderDetails[order._id] && orderDetails[order._id].length > 0) ? (
                <ul className="list-disc pl-6">
                  {orderDetails[order._id].map((ct) => (
                    <li key={ct._id} className="mb-3 flex items-center gap-3">
                      <img
                        src={ct.MaSP?.HinhAnhURL && ct.MaSP.HinhAnhURL.trim() !== "" ? ct.MaSP.HinhAnhURL : "/no-image.png"}
                        alt={ct.MaSP?.TenSP || "No Image"}
                        className="w-12 h-12 object-cover rounded border border-black"
                      />
                      <span className="font-semibold">{ct.MaSP?.TenSP || "[SP đã xóa]"}</span>
                      <span className="ml-2">x {ct.SoLuong} ({ct.DonGia?.toLocaleString()} ₫/sp)</span>
                    </li>
                  ))}
                </ul>
              ) : (
                <span className="text-gray-500">Không có sản phẩm</span>
              )}
            </div>
            {canCancel && order.TrangThai === "XacNhan" && (
              <button onClick={() => handleCancel(order._id)} className="mt-3 bg-red-500 hover:bg-red-600 text-white px-4 py-2 rounded border border-black">Hủy đơn</button>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <>
      {/* Popup xác nhận hủy đơn */}
      {confirmCancelId && (
        <div style={{position:'fixed',top:0,left:0,right:0,bottom:0,background:'rgba(0,0,0,0.2)',zIndex:9999,display:'flex',alignItems:'center',justifyContent:'center'}}>
          <div style={{background:'#fff',padding:32,borderRadius:12,boxShadow:'0 2px 16px #0003',minWidth:320}}>
            <div className="font-bold text-lg mb-4">Bạn chắc chắn muốn hủy đơn hàng này?</div>
            <div className="flex gap-4 justify-end">
              <button onClick={()=>setConfirmCancelId(null)} className="px-4 py-2 rounded border border-black bg-gray-200 hover:bg-gray-300">Không</button>
              <button onClick={()=>doCancelOrder(confirmCancelId)} className="px-4 py-2 rounded border border-black bg-red-500 text-white hover:bg-red-600">Hủy đơn</button>
            </div>
          </div>
        </div>
      )}
      <div className="min-h-screen bg-white text-black p-8">
        <h2 className="text-4xl font-extrabold mb-8 text-center border-b-4 border-black pb-4">Đơn hàng của tôi</h2>
        <div className="flex gap-4 justify-center mb-8">
          <button onClick={() => setTab("current")}
            className={`px-6 py-2 border-2 border-black rounded-lg font-semibold ${tab === "current" ? "bg-black text-white" : "bg-white text-black"}`}>Đơn hàng hiện tại</button>
          <button onClick={() => setTab("history")}
            className={`px-6 py-2 border-2 border-black rounded-lg font-semibold ${tab === "history" ? "bg-black text-white" : "bg-white text-black"}`}>Lịch sử đơn hàng</button>
        </div>
        {tab === "current" ? (
          <div>
            {orders.length === 0 ? <p className="text-gray-500 text-center">Không có đơn hàng nào.</p> : orders.map(order => renderOrder(order, true))}
          </div>
        ) : (
          <div>
            {history.length === 0 ? <p className="text-gray-500 text-center">Không có lịch sử đơn hàng.</p> : history.map(order => renderOrder(order, false))}
          </div>
        )}
      </div>
      <Footer />
    </>
  );
};

export default DonHangPage;