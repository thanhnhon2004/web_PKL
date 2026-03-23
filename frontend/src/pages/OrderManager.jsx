import React, { useEffect, useState } from "react";
import { getAllOrders, updateOrderStatus } from "../services/order";
import { usePopup } from "../components/PopupContext";

export default function OrderManager() {
  const [orders, setOrders] = useState([]);
  const [search, setSearch] = useState("");
  const [searchType, setSearchType] = useState("all");
  const [filterStatus, setFilterStatus] = useState("");
  const [filterPrice, setFilterPrice] = useState("");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [status, setStatus] = useState("");
  const [showDetail, setShowDetail] = useState(false);
  // Lấy danh sách hóa đơn
  useEffect(() => {
    getAllOrders().then(setOrders).catch(() => setOrders([]));
  }, []);
  const popup = usePopup();
  const handleShowDetail = (order) => {
    setSelectedOrder(order);
    setStatus(order.TrangThai || "");
    setShowDetail(true);
  };
  const handleUpdateStatus = async () => {
    try {
      await updateOrderStatus(selectedOrder._id, status);
      setShowDetail(false);
      // Refresh lại danh sách hóa đơn
      const newList = await getAllOrders();
      setOrders(newList);
    } catch {
      popup("Cập nhật trạng thái thất bại!", "error");
    }
  };
  // Lọc và tìm kiếm đơn hàng
  const filteredOrders = orders.filter(order => {
    // Lọc trạng thái
    if (filterStatus && order.TrangThai !== filterStatus) return false;
    // Lọc giá (theo tổng tiền)
    if (filterPrice && order.TongTien < Number(filterPrice)) return false;
    // Tìm kiếm
    if (search) {
      if (searchType === "ma" && !order._id.toLowerCase().includes(search.toLowerCase())) return false;
      if (searchType === "khach" && !(order.MaKH?.HoTen || "").toLowerCase().includes(search.toLowerCase())) return false;
      if (searchType === "sanpham") {
        const found = (order.ChiTiet || []).some(ct => (ct.TenSP || "").toLowerCase().includes(search.toLowerCase()));
        if (!found) return false;
      }
      if (searchType === "all") {
        const found = order._id.toLowerCase().includes(search.toLowerCase()) ||
          (order.MaKH?.HoTen || "").toLowerCase().includes(search.toLowerCase()) ||
          (order.ChiTiet || []).some(ct => (ct.TenSP || "").toLowerCase().includes(search.toLowerCase()));
        if (!found) return false;
      }
    }
    return true;
  });

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Danh sách hóa đơn</h2>
      {/* Thanh tìm kiếm và lọc */}
      <div className="flex flex-wrap gap-4 mb-4 items-end">
        <div>
          <label className="block text-sm font-medium">Tìm kiếm</label>
          <input className="border border-black rounded px-3 py-2" value={search} onChange={e => setSearch(e.target.value)} placeholder="Nhập từ khóa..." />
        </div>
        <div>
          <label className="block text-sm font-medium">Theo</label>
          <select className="border border-black rounded px-3 py-2" value={searchType} onChange={e => setSearchType(e.target.value)}>
            <option value="all">Tất cả</option>
            <option value="ma">Mã hóa đơn</option>
            <option value="khach">Tên khách hàng</option>
            <option value="sanpham">Tên sản phẩm</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Lọc trạng thái</label>
          <select className="border border-black rounded px-3 py-2" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Tất cả</option>
            <option value="XacNhan">Chờ xác nhận</option>
            <option value="DangGiao">Đang giao</option>
            <option value="DaGiao">Đã giao</option>
            <option value="Huy">Đã hủy</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium">Lọc theo giá tối thiểu</label>
          <input className="border border-black rounded px-3 py-2" type="number" min="0" value={filterPrice} onChange={e => setFilterPrice(e.target.value)} placeholder="VNĐ" />
        </div>
      </div>
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full border border-black rounded-lg bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-2">Mã hóa đơn</th>
              <th className="border border-black px-4 py-2">Khách hàng</th>
              <th className="border border-black px-4 py-2">Ngày tạo</th>
              <th className="border border-black px-4 py-2">Tổng tiền</th>
              <th className="border border-black px-4 py-2">Trạng thái</th>
              <th className="border border-black px-4 py-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {filteredOrders.map(order => (
              <tr key={order._id}>
                <td className="border border-black px-4 py-2">{order._id}</td>
                <td className="border border-black px-4 py-2">{order.MaKH?.HoTen || order.TenKhachHang || (typeof order.MaKH === "string" ? order.MaKH : "")}</td>
                <td className="border border-black px-4 py-2">{order.NgayTao ? new Date(order.NgayTao).toLocaleString() : ""}</td>
                <td className="border border-black px-4 py-2">{order.TongTien?.toLocaleString() || ""}</td>
                <td className="border border-black px-4 py-2">{order.TrangThai}</td>
                <td className="border border-black px-4 py-2">
                  <button className="bg-blue-500 hover:bg-blue-600 text-white rounded px-3 py-1" onClick={() => handleShowDetail(order)}>Chi tiết</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Modal chi tiết hóa đơn */}
      {showDetail && selectedOrder && (
        <div className="fixed inset-0 bg-black bg-opacity-30 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-8 w-full max-w-2xl relative">
            <button className="absolute top-2 right-2 text-xl" onClick={() => setShowDetail(false)}>×</button>
            <h3 className="text-lg font-bold mb-4">Chi tiết hóa đơn</h3>
            <div className="mb-4">
              <div><b>Mã hóa đơn:</b> {selectedOrder._id}</div>
              <div><b>Khách hàng:</b> {selectedOrder.MaKH?.HoTen || selectedOrder.TenKhachHang || (typeof selectedOrder.MaKH === "string" ? selectedOrder.MaKH : "")}</div>
              <div><b>Ngày tạo:</b> {selectedOrder.NgayTao ? new Date(selectedOrder.NgayTao).toLocaleString() : ""}</div>
              <div><b>Tổng tiền:</b> {selectedOrder.TongTien?.toLocaleString() || ""}</div>
              <div><b>Trạng thái:</b> {selectedOrder.TrangThai}</div>
            </div>
            <div className="mb-4">
              <b>Danh sách sản phẩm:</b>
              <ul className="list-disc ml-6">
                {(selectedOrder.ChiTiet || []).map((ct, idx) => (
                  <li key={idx}>
                    {ct.TenSP || ct.MaSP} - SL: {ct.SoLuong} - Giá: {ct.GiaBan?.toLocaleString()}
                  </li>
                ))}
              </ul>
            </div>
            <div className="flex gap-4 items-center">
              <select className="border border-black rounded px-3 py-2" value={status} onChange={e => setStatus(e.target.value)}>
                <option value="">Chọn trạng thái</option>
                <option value="XacNhan">Chờ xác nhận</option>
                <option value="DangGiao">Đang giao</option>
                <option value="DaGiao">Đã giao</option>
                <option value="Huy">Đã hủy</option>
              </select>
              <button className="bg-green-500 hover:bg-green-600 text-white rounded px-4 py-2" onClick={handleUpdateStatus}>Cập nhật trạng thái</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
