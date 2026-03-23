import React, { useState, useEffect } from "react";
import { usePopup } from "../components/PopupContext";
import { useCart } from "../context/CartContext.jsx";
import API from "../services/api"
import { useNavigate } from "react-router-dom";
import Footer from "../components/Footer";
const Shop = () => {
  const [page, setPage] = useState(1)
const [totalPages, setTotalPages] = useState(1)
  const navigate = useNavigate();
  const [products, setProducts] = useState([])
const [brands, setBrands] = useState([])
  const [selectedBrand, setSelectedBrand] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [sortOrder, setSortOrder] = useState("asc");

useEffect(() => {
  API.get("/thuonghieu")
    .then(res => setBrands(res.data))
    .catch(err => console.log(err))
}, [])
const { updateCartCount } = useCart();
const popup = usePopup();
const addToCart = async (MaSP) => {
  try {
    let MaGH = localStorage.getItem("MaGH")
    const MaKH = localStorage.getItem("customerId")
    if (!MaGH) {
      const res = await API.post("/giohang/taogiohang", { MaKH })
      MaGH = res.data._id
      localStorage.setItem("MaGH", MaGH)
    }
    await API.post("/giohang/them", {
      MaGH,
      MaSP,
      SoLuong: 1
    })
    updateCartCount();
    popup("Đã thêm vào giỏ hàng", "success");
  } catch (error) {
    popup(error.response?.data?.message || "Lỗi khi thêm vào giỏ hàng!", "error");
    console.log(error)
  }
}
  useEffect(() => {
  API.get("/sanpham", {
   params: {
      search: searchTerm,
      brand: selectedBrand,
      sort: sortOrder,
      page: page,
      limit: 6
    }
})
   .then(res => {
      setProducts(res.data.data)
      setTotalPages(res.data.totalPages)
    })
    .catch(err => console.log(err))
}, [searchTerm, selectedBrand, sortOrder,page])
const selectedBrandName = brands.find(
  (b) => b._id === selectedBrand
)?.TenThuongHieu
  
  return (
    <>
     <div
      className="w-full h-[320px] bg-cover bg-center relative flex items-center justify-center"
      style={{ backgroundImage: "url('/bannershop.jpg')" }} // thay bằng ảnh thực tế
    >
      {/* Lớp phủ mờ để chữ nổi bật */}
      <div className="absolute inset-0 bg-black/50"></div>

      {/* Nội dung chữ */}
      <div className="relative text-center text-white px-6">
        <h2 className="text-2xl md:text-3xl font-semibold">Ưu đãi đặc biệt</h2>
        <h1 className="text-4xl md:text-5xl font-bold mt-2">Sale 40% Off</h1>
        <p className="mt-3 text-gray-200 text-lg">
          Khám phá bộ sưu tập mới nhất với mức giá ưu đãi hấp dẫn.
        </p>
        <div className="mt-6 flex justify-center gap-4">
          <button className="bg-white text-black font-semibold px-6 py-2 rounded-md hover:bg-gray-200">
            Mua ngay
          </button>
          <button className="border border-white text-white px-6 py-2 rounded-md hover:bg-gray-700">
            Xem chi tiết
          </button>
        </div>
      </div>
    </div>
     <div className="flex">
     {/* Sidebar lọc hãng xe */}
<div className="w-1/5 p-4 border-r">
  <div className="sticky z-20" style={{ top: '80px' }}>
  <ul className="space-y-2 border-2 rounded-md p-3 bg-white">
  <h3 className="text-xl font-semibold mb-4 ">Hãng xe</h3>
    <li
      className={`cursor-pointer ${!selectedBrand ? "font-bold" : ""}`}
      onClick={() => setSelectedBrand(null)}
    >
      Tất cả
    </li>
   {brands.map((brand) => (
  <li
    key={brand._id}
    className={`cursor-pointer ${
      selectedBrand === brand._id
        ? "font-bold text-blue-600"
        : ""
    }`}
    onClick={() => setSelectedBrand(brand._id)}
  >
    {brand.TenThuongHieu}
  </li>
))}
  </ul>
  </div>
</div>

      {/* Nội dung chính */}
      <div className="w-4/5 p-6">
        {/* Thanh tiêu đề + tìm kiếm + sắp xếp */}
        <div className="sticky top-0 bg-white z-10 py-4 flex flex-col md:flex-row md:items-center md:justify-between gap-4 border-b">
          <h2 className="text-3xl font-bold">
             {selectedBrandName || "Sản phẩm"}
          </h2>
          <div className="flex items-center gap-4">
            <input
              type="text"
              placeholder="Tìm kiếm..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="border px-3 py-2 rounded-md"
            />
            <select
              value={sortOrder}
              onChange={(e) => setSortOrder(e.target.value)}
              className="border px-3 py-2 rounded-md"
            >
              <option value="asc">Sắp xếp theo giá ↑</option>
              <option value="desc">Sắp xếp theo giá ↓</option>
            </select>
          </div>
        </div>

        {/* Grid sản phẩm */}
       <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-6">
  {products.map((p) => (
    <div
      key={p._id}
      className="relative bg-white rounded-lg shadow-md overflow-hidden group border-2 "
    >
      {/* Khối ảnh */}
      <div className="relative border">
        <img
          src={p.HinhAnhURL && p.HinhAnhURL.trim() !== "" ? p.HinhAnhURL : "/no-image.png"}
          alt={p.TenSP}
          className="w-full h-48 object-cover"
        />
        {/* Overlay chỉ phủ ảnh */}
        <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition"></div>

        {/* Hover actions nằm trên ảnh */}
        <div className="absolute inset-0 flex items-center justify-center gap-4 opacity-0 group-hover:opacity-100 transition">
          <button onClick={() => addToCart(p._id)}  className="bg-white text-black px-4 py-2 rounded-md">
            Add to Cart
          </button>
          <button className="bg-white text-black w-10 h-10 flex items-center justify-center rounded-md"
           onClick={() => navigate(`/sanpham/${p._id}`)}          >
            👁
          </button>
        </div>
      </div>

      {/* Nội dung chữ (luôn rõ ràng) */}
      <div className="p-4">
        <h3 className="text-lg font-semibold">{p.TenSP}</h3>
        <p className="text-gray-600">{p.MaThuongHieu.TenThuongHieu}</p>
        <p className="text-blue-600 font-bold">${p.GiaBan}</p>
      </div>
    </div>
  ))}
</div>

      </div>
    </div>
    <div className="flex justify-center gap-2 mt-6 mb-4">

  <button
    disabled={page === 1}
    onClick={() => setPage(page - 1)}
    className="px-4 py-2 border rounded"
  >
    Prev
  </button>

  <span className="px-4 py-2">
    Page {page} / {totalPages}
  </span>

  <button
    disabled={page === totalPages}
    onClick={() => setPage(page + 1)}
    className="px-4 py-2 border rounded"
  >
    Next
  </button>

</div>
<Footer/>
    </>
  );
};
export default Shop;
