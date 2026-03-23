import React, { useState, useEffect } from "react";
import { getAllProducts, deleteProduct, updateProduct, createProduct } from "../services/product";
import { usePopup } from "../components/PopupContext";
import { uploadImageToCloudinary } from "../services/imageUpload";
import { getAllCategories, getAllBrands } from "../services/option";

export default function ProductManager() {
  // State cho form thêm/sửa
  const [form, setForm] = useState({
    ten: "",
    gia: "",
    moTa: "",
    soLuong: "",
    danhMuc: "",
    thuongHieu: "",
    anh: ""
  });
  const [uploading, setUploading] = useState(false);
  // State cho danh sách sản phẩm
  const [products, setProducts] = useState([]);
  // State cho id đang sửa
  const [editingId, setEditingId] = useState(null);
  const [categories, setCategories] = useState([]);
  const [brands, setBrands] = useState([]);

  // useEffect sẽ gọi API lấy danh sách sản phẩm ở đây
  useEffect(() => {
    getAllProducts().then(setProducts).catch(() => setProducts([]));
    getAllCategories().then(setCategories).catch(() => setCategories([]));
    getAllBrands().then(setBrands).catch(() => setBrands([]));
  }, []);

  const handleChange = (e) => {
    const { name, value, files } = e.target;
    if (name === "anhFile" && files && files[0]) {
      setUploading(true);
      uploadImageToCloudinary(files[0])
        .then(url => setForm(f => ({ ...f, anh: url })))
        .finally(() => setUploading(false));
    } else {
      setForm({ ...form, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (editingId) {
      // Gọi API cập nhật sản phẩm
      const updateData = {
        TenSP: form.ten,
        GiaBan: Number(form.gia),
        SoLuongTon: Number(form.soLuong),
        MaDanhMuc: form.danhMuc,
        MaThuongHieu: form.thuongHieu,
        HinhAnhURL: form.anh,
        MoTa: form.moTa
      };
      try {
        await updateProduct(editingId, updateData);
        const newList = await getAllProducts();
        setProducts(newList);
        setEditingId(null);
      } catch {
          popup("Cập nhật sản phẩm thất bại!", "error");
      }
    } else {
      // Gọi API thêm sản phẩm
      const createData = {
        TenSP: form.ten,
        GiaBan: Number(form.gia),
        SoLuongTon: Number(form.soLuong),
        MaDanhMuc: form.danhMuc,
        MaThuongHieu: form.thuongHieu,
        HinhAnhURL: form.anh,
        MoTa: form.moTa
      };
      try {
        await createProduct(createData);
        const newList = await getAllProducts();
        setProducts(newList);
      } catch {
          popup("Thêm sản phẩm thất bại!", "error");
      }
    }
    setForm({ ten: "", gia: "", moTa: "", soLuong: "", danhMuc: "", thuongHieu: "", anh: "" });
  };

  const handleEdit = (sp) => {
    setForm({
      ten: sp.TenSP || "",
      gia: sp.GiaBan || "",
      moTa: sp.MoTa || "",
      soLuong: sp.SoLuongTon || "",
      danhMuc: sp.MaDanhMuc?._id || sp.MaDanhMuc || "",
      thuongHieu: sp.MaThuongHieu?._id || sp.MaThuongHieu || "",
      anh: sp.HinhAnhURL || ""
    });
    setEditingId(sp._id);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Bạn có chắc chắn muốn xóa sản phẩm này?")) return;
    try {
      await deleteProduct(id);
      setProducts(products.filter(sp => sp._id !== id));
    } catch {
        popup("Xóa sản phẩm thất bại!", "error");
    }
  };

  return (
    <div className="w-full max-w-7xl mx-auto p-6">
      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Thêm sản phẩm</h2>
      <form onSubmit={handleSubmit} className="bg-white border border-black rounded-lg p-6 mb-8 flex flex-col gap-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <input className="border border-black rounded px-3 py-2 w-full" name="ten" placeholder="Tên sản phẩm" value={form.ten} onChange={handleChange} required />
          <input className="border border-black rounded px-3 py-2 w-full" name="gia" placeholder="Giá" value={form.gia} onChange={handleChange} required />
          <input className="border border-black rounded px-3 py-2 w-full" name="soLuong" placeholder="Số lượng" value={form.soLuong} onChange={handleChange} required />
          <div className="flex flex-col gap-2">
            <input className="border border-black rounded px-3 py-2 w-full" name="anh" placeholder="Ảnh (URL)" value={form.anh} onChange={handleChange} />
            <input type="file" accept="image/*" name="anhFile" onChange={handleChange} />
            {uploading && <span className="text-blue-500">Đang upload ảnh...</span>}
            {form.anh && <img src={form.anh} alt="Ảnh xem trước" className="w-24 h-24 object-cover border" />}
          </div>
          <select className="border border-black rounded px-3 py-2 w-full" name="danhMuc" value={form.danhMuc} onChange={handleChange} required>
            <option value="">Chọn danh mục</option>
            {categories.map(dm => (
              <option key={dm._id} value={dm._id}>{dm.TenDanhMuc || dm.tenDanhMuc || dm.name}</option>
            ))}
          </select>
          <select className="border border-black rounded px-3 py-2 w-full" name="thuongHieu" value={form.thuongHieu} onChange={handleChange} required>
            <option value="">Chọn thương hiệu</option>
            {brands.map(th => (
              <option key={th._id} value={th._id}>{th.TenThuongHieu || th.tenThuongHieu || th.name}</option>
            ))}
          </select>
        </div>
        <textarea className="border border-black rounded px-3 py-2 w-full" name="moTa" placeholder="Mô tả" value={form.moTa} onChange={handleChange} />
        <button type="submit" className="bg-black text-white rounded px-6 py-2 w-fit self-end">
          {editingId ? "Cập nhật" : "Thêm sản phẩm"}
        </button>
      </form>

      <h2 className="text-xl font-bold mb-4 border-b-2 border-black pb-2">Danh sách sản phẩm</h2>
      <div className="overflow-x-auto">
        <table className="min-w-full border border-black rounded-lg bg-white">
          <thead>
            <tr className="bg-gray-100">
              <th className="border border-black px-4 py-2">Tên</th>
              <th className="border border-black px-4 py-2">Giá</th>
              <th className="border border-black px-4 py-2">Số lượng</th>
              <th className="border border-black px-4 py-2">Danh mục</th>
              <th className="border border-black px-4 py-2">Thương hiệu</th>
              <th className="border border-black px-4 py-2">Ảnh</th>
              <th className="border border-black px-4 py-2">Mô tả</th>
              <th className="border border-black px-4 py-2">Hành động</th>
            </tr>
          </thead>
          <tbody>
            {products.map(sp => (
              <tr key={sp._id}>
                <td className="border border-black px-4 py-2">{sp.TenSP}</td>
                <td className="border border-black px-4 py-2">{sp.GiaBan}</td>
                <td className="border border-black px-4 py-2">{sp.SoLuongTon}</td>
                <td className="border border-black px-4 py-2">{sp.MaDanhMuc?.TenDanhMuc || sp.MaDanhMuc || ""}</td>
                <td className="border border-black px-4 py-2">{sp.MaThuongHieu?.TenThuongHieu || sp.MaThuongHieu || ""}</td>
                <td className="border border-black px-4 py-2"><img src={sp.HinhAnhURL} alt="ảnh" className="w-16 h-16 object-cover" /></td>
                <td className="border border-black px-4 py-2">{sp.MoTa}</td>
                <td className="border border-black px-4 py-2 flex gap-2 justify-center">
                  <button className="bg-yellow-400 hover:bg-yellow-500 text-black rounded px-3 py-1" onClick={() => handleEdit(sp)}>Sửa</button>
                  <button className="bg-red-500 hover:bg-red-600 text-white rounded px-3 py-1" onClick={() => handleDelete(sp._id)}>Xóa</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
