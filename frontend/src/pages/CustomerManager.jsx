
import React, { useEffect, useState } from "react";
import {
  getAllCustomers,
  getCustomerDetail,
  getCustomerByAccount,
  getOrdersByCustomer,
} from "../services/customer";

export default function CustomerManager() {
  const [customers, setCustomers] = useState([]);
  const [search, setSearch] = useState("");
  const [filterStatus, setFilterStatus] = useState("");


  // Modal state
  const [showModal, setShowModal] = useState(false);
  const [selectedCustomer, setSelectedCustomer] = useState(null);
  const [account, setAccount] = useState(null);
  const [orders, setOrders] = useState([]);
  const [loadingDetail, setLoadingDetail] = useState(false);

  // Lấy danh sách khách hàng
  useEffect(() => {
    getAllCustomers().then(setCustomers);
  }, []);

  // Xem chi tiết khách hàng
  const handleViewDetail = async (cus) => {
    setShowModal(true);
    setSelectedCustomer(null);
    setAccount(null);
    setOrders([]);
    setLoadingDetail(true);
    try {
      const detail = await getCustomerDetail(cus._id);
      setSelectedCustomer(detail);
      if (detail.MaTK) {
        // Nếu MaTK là object (do populate), lấy _id, nếu là string thì giữ nguyên
        const maTKid = typeof detail.MaTK === "object" && detail.MaTK !== null ? detail.MaTK._id : detail.MaTK;
        if (maTKid) {
          const acc = await getCustomerByAccount(maTKid);
          setAccount(acc);
        }
      }
      const orderList = await getOrdersByCustomer(cus._id);
      setOrders(orderList);
    } catch (err) {
      // Xử lý lỗi nếu cần
    }
    setLoadingDetail(false);
  };

  // Lọc và tìm kiếm khách hàng
  // Lọc và tìm kiếm khách hàng (theo trạng thái tài khoản nếu có)
  const filteredCustomers = customers.filter(cus => {
    // Nếu có MaTK và MaTK.TrangThai thì lọc theo trạng thái tài khoản
    const accountStatus = cus.MaTK && cus.MaTK.TrangThai ? cus.MaTK.TrangThai : cus.TrangThai;
    if (filterStatus && accountStatus !== filterStatus) return false;
    if (search) {
      const email = cus.MaTK && cus.MaTK.Email ? cus.MaTK.Email : (cus.Email || "");
      const found = (cus.HoTen || "").toLowerCase().includes(search.toLowerCase()) ||
        email.toLowerCase().includes(search.toLowerCase()) ||
        (cus.SoDienThoai || "").toLowerCase().includes(search.toLowerCase());
      if (!found) return false;
    }
    return true;
  });

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Quản lý khách hàng</h2>
      {/* Thanh tìm kiếm và lọc */}
      <div className="flex flex-wrap gap-4 mb-4 items-end">
        <div>
          <label className="block text-sm font-medium">Tìm kiếm</label>
          <input className="border border-black rounded px-3 py-2" value={search} onChange={e => setSearch(e.target.value)} placeholder="Tên, email, SĐT..." />
        </div>
        <div>
          <label className="block text-sm font-medium">Lọc trạng thái</label>
          <select className="border border-black rounded px-3 py-2" value={filterStatus} onChange={e => setFilterStatus(e.target.value)}>
            <option value="">Tất cả</option>
            <option value="HoatDong">Hoạt động</option>
            <option value="Khoa">Khóa</option>
          </select>
        </div>
      </div>
      <div className="overflow-x-auto mb-8">
        <table className="min-w-full border border-black rounded-lg bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-2">Họ tên</th>
              <th className="border border-black px-4 py-2">Email</th>
              <th className="border border-black px-4 py-2">Số điện thoại</th>
              <th className="border border-black px-4 py-2">Địa chỉ</th>
              <th className="border border-black px-4 py-2">Trạng thái</th>
            </tr>
          </thead>
          <tbody>
            {filteredCustomers.map(cus => {
              const email = cus.MaTK && cus.MaTK.Email ? cus.MaTK.Email : (cus.Email || "");
              const accountStatus = cus.MaTK && cus.MaTK.TrangThai ? cus.MaTK.TrangThai : cus.TrangThai;
              return (
                <tr key={cus._id}>
                  <td className="border border-black px-4 py-2">{cus.HoTen}</td>
                  <td className="border border-black px-4 py-2">{email}</td>
                  <td className="border border-black px-4 py-2">{cus.SoDienThoai}</td>
                  <td className="border border-black px-4 py-2">{cus.DiaChi}</td>
                  <td className="border border-black px-4 py-2">{accountStatus === "HoatDong" ? "Hoạt động" : "Khóa"}</td>
                  <td className="border border-black px-4 py-2">
                    <button
                      className="bg-blue-500 hover:bg-blue-600 text-white px-3 py-1 rounded"
                      onClick={() => handleViewDetail(cus)}
                    >
                      Xem chi tiết
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    {/* Modal chi tiết khách hàng */}
    {showModal && (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40">
        <div className="bg-white rounded-lg shadow-lg w-full max-w-2xl p-6 relative">
          <button
            className="absolute top-2 right-2 text-gray-500 hover:text-black text-2xl"
            onClick={() => setShowModal(false)}
          >
            &times;
          </button>
          <h3 className="text-lg font-bold mb-4">Chi tiết khách hàng</h3>
          {loadingDetail ? (
            <div>Đang tải...</div>
          ) : selectedCustomer ? (
            <div>
              <div className="mb-2"><b>Họ tên:</b> {selectedCustomer.HoTen}</div>
              <div className="mb-2"><b>Email:</b> {account && account.Email ? account.Email : "-"}</div>
              <div className="mb-2"><b>Số điện thoại:</b> {selectedCustomer.SoDienThoai}</div>
              <div className="mb-2"><b>Địa chỉ:</b> {selectedCustomer.DiaChi}</div>
              <div className="mb-2"><b>Trạng thái:</b> {account && account.TrangThai === "HoatDong" ? "Hoạt động" : "Khóa"}</div>
              <div className="mb-2"><b>Mã tài khoản:</b> {selectedCustomer.MaTK ? (typeof selectedCustomer.MaTK === "object" && selectedCustomer.MaTK !== null ? selectedCustomer.MaTK._id : selectedCustomer.MaTK) : "-"}</div>
              {account && (
                <div className="mb-2 p-2 border rounded bg-gray-50">
                  <div className="font-semibold">Thông tin tài khoản:</div>
                  {account.TenDangNhap && (
                    <div><b>Tên đăng nhập:</b> {account.TenDangNhap}</div>
                  )}
                  <div><b>Email:</b> {account.Email}</div>
                  <div><b>Loại tài khoản:</b> {account.LoaiTK}</div>
                  <div><b>Trạng thái:</b> {account.TrangThai === "HoatDong" ? "Hoạt động" : "Khóa"}</div>
                </div>
              )}
              <div className="mt-4">
                <div className="font-semibold mb-1">Danh sách mã hóa đơn đã mua:</div>
                {orders.length === 0 ? (
                  <div>Chưa có hóa đơn nào.</div>
                ) : (
                  <ul className="list-disc pl-6">
                    {orders.map(order => (
                      <li key={order._id}>
                        Mã hóa đơn: <b>{order._id}</b> | Ngày đặt: {order.NgayDat ? new Date(order.NgayDat).toLocaleString() : "-"} | Tổng tiền: {order.TongTien?.toLocaleString()}đ
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          ) : (
            <div>Không tìm thấy thông tin khách hàng.</div>
          )}
        </div>
      </div>
    )}
  </div>
  );
}
