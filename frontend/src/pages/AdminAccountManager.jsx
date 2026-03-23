import React, { useState, useEffect } from "react";
import { getAllAccounts, updateAccount, createAccount, deleteAccount } from "../services/account";

const adminRoles = [
  { value: "SuperAdmin", label: "Super Admin" },
  { value: "QuanLySanPham", label: "Quản lý sản phẩm" },
  { value: "QuanLyDonHang", label: "Quản lý đơn hàng" },
];
const accountTypes = [
  { value: "Admin", label: "Admin" },
  { value: "KhachHang", label: "Khách hàng" },
];


export default function AdminAccountManager() {
  const [accounts, setAccounts] = useState([]);
  useEffect(() => {
    getAllAccounts().then(setAccounts).catch(() => setAccounts([]));
  }, []);
  const [form, setForm] = useState({
    HoTen: "",
    Email: "",
    MatKhau: "", // Ẩn trường mật khẩu khi sửa
    LoaiTK: accountTypes[0].value,
    VaiTro: adminRoles[0].value,
    SoDienThoai: "",
    DiaChi: "",
  });
  const [editingId, setEditingId] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    // Nếu đổi loại tài khoản sang Khách hàng thì reset VaiTro
    if (name === "LoaiTK") {
      setForm(f => ({ ...f, LoaiTK: value, VaiTro: value === "Admin" ? adminRoles[0].value : "", }));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Không gửi trường MatKhau khi cập nhật
      try {
        const submitData = { ...form };
        delete submitData.MatKhau; // Không gửi MatKhau khi cập nhật
        // Nếu là admin thì không gửi SĐT, Địa chỉ
        if (form.LoaiTK === "Admin") {
          delete submitData.SoDienThoai;
          delete submitData.DiaChi;
        }
        const updated = await updateAccount(editingId, submitData);
        setAccounts(accounts.map(acc => acc._id === editingId ? { ...acc, ...updated } : acc));
        setEditingId(null);
      } catch (err) {
        alert("Cập nhật tài khoản thất bại!");
      }
    } else {
      // Thêm mới tài khoản
      try {
        const submitData = { ...form };
        if (form.LoaiTK === "Admin") {
          delete submitData.SoDienThoai;
          delete submitData.DiaChi;
        }
        const created = await createAccount(submitData);
        // Gộp kết quả trả về vào danh sách
        let newAcc = created.taiKhoan || {};
        if (created.admin) newAcc = { ...newAcc, ...created.admin };
        if (created.khachHang) newAcc = { ...newAcc, ...created.khachHang };
        setAccounts([...accounts, newAcc]);
      } catch (err) {
        alert("Tạo tài khoản thất bại!");
      }
    }
    setForm({
      HoTen: "",
      Email: "",
      MatKhau: "",
      LoaiTK: accountTypes[0].value,
      VaiTro: adminRoles[0].value,
      SoDienThoai: "",
      DiaChi: "",
    });
  };

  const handleEdit = (acc) => {
    setForm({
      HoTen: acc.HoTen,
      Email: acc.Email,
      MatKhau: "",
      LoaiTK: acc.LoaiTK || "Admin",
      VaiTro: acc.VaiTro || "",
      SoDienThoai: acc.SoDienThoai || "",
      DiaChi: acc.DiaChi || "",
    });
    // Luôn lấy _id của TaiKhoan (nếu có trường MaTK thì dùng MaTK, còn không thì dùng _id)
    setEditingId(acc.MaTK ? acc.MaTK : acc._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa tài khoản này?")) return;
    try {
      await deleteAccount(id);
      setAccounts(accounts.filter(acc => acc._id !== id && acc.MaTK !== id));
      if (editingId === id) setEditingId(null);
    } catch (err) {
      alert("Xóa tài khoản thất bại!");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Thêm tài khoản</h2>
      <form onSubmit={handleSubmit} className="bg-white border border-black rounded-lg p-6 mb-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input
            className="border border-black rounded px-3 py-2 w-full"
            name="HoTen"
            placeholder="Họ tên"
            value={form.HoTen}
            onChange={handleChange}
            required
          />
          <input
            className="border border-black rounded px-3 py-2 w-full"
            name="Email"
            placeholder="Email"
            type="email"
            value={form.Email}
            onChange={handleChange}
            required
          />
          {/* Ẩn trường mật khẩu khi sửa */}
          {!editingId && (
            <input
              className="border border-black rounded px-3 py-2 w-full"
              name="MatKhau"
              placeholder="Mật khẩu"
              type="password"
              value={form.MatKhau}
              onChange={handleChange}
              required
            />
          )}
          {/* Chỉ cho nhập SĐT và Địa chỉ nếu là Khách hàng */}
          {form.LoaiTK === "KhachHang" && (
            <>
              <input
                className="border border-black rounded px-3 py-2 w-full"
                name="SoDienThoai"
                placeholder="Số điện thoại"
                value={form.SoDienThoai}
                onChange={handleChange}
              />
              <input
                className="border border-black rounded px-3 py-2 w-full md:col-span-2"
                name="DiaChi"
                placeholder="Địa chỉ"
                value={form.DiaChi}
                onChange={handleChange}
              />
            </>
          )}
          <select
            className="border border-black rounded px-3 py-2 w-full"
            name="LoaiTK"
            value={form.LoaiTK}
            onChange={handleChange}
          >
            {accountTypes.map(t => (
              <option key={t.value} value={t.value}>{t.label}</option>
            ))}
          </select>
          {form.LoaiTK === "Admin" && (
            <select
              className="border border-black rounded px-3 py-2 w-full"
              name="VaiTro"
              value={form.VaiTro}
              onChange={handleChange}
            >
              {adminRoles.map(r => (
                <option key={r.value} value={r.value}>{r.label}</option>
              ))}
            </select>
          )}
        </div>
        <button type="submit" className="bg-black text-white rounded px-6 py-2 w-fit self-end">
          {editingId ? "Cập nhật" : "Thêm tài khoản"}
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Danh sách tài khoản</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-black rounded-lg bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-2">Họ tên</th>
              <th className="border border-black px-4 py-2">Email</th>
              <th className="border border-black px-4 py-2">Loại tài khoản</th>
              <th className="border border-black px-4 py-2">Vai trò</th>
              <th className="border border-black px-4 py-2">SĐT</th>
              <th className="border border-black px-4 py-2">Địa chỉ</th>
              <th className="border border-black px-4 py-2">Trạng thái</th>
              <th className="border border-black px-4 py-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {accounts.map(acc => (
              <tr key={acc._id}>
                <td className="border border-black px-4 py-2">{acc.HoTen}</td>
                <td className="border border-black px-4 py-2">{acc.Email}</td>
                <td className="border border-black px-4 py-2">{acc.LoaiTK || "Admin"}</td>
                <td className="border border-black px-4 py-2">{acc.LoaiTK === "Admin" ? (adminRoles.find(r => r.value === acc.VaiTro)?.label || acc.VaiTro) : ""}</td>
                <td className="border border-black px-4 py-2">{acc.SoDienThoai || ""}</td>
                <td className="border border-black px-4 py-2">{acc.DiaChi || ""}</td>
                <td className="border border-black px-4 py-2">{acc.TrangThai === "HoatDong" ? "Hoạt động" : "Khóa"}</td>
                <td className="border border-black px-4 py-2 flex gap-2 justify-center">
                  <button
                    className="bg-yellow-400 hover:bg-yellow-500 text-black rounded px-3 py-1"
                    onClick={() => handleEdit(acc)}
                  >
                    Sửa
                  </button>
                  <button
                    className="bg-red-500 hover:bg-red-600 text-white rounded px-3 py-1"
                    onClick={() => handleDelete(acc.MaTK ? acc.MaTK : acc._id)}
                  >
                    Xóa
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
