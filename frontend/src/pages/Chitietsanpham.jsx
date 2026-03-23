import React, { useEffect, useState } from "react";
import { usePopup } from "../components/PopupContext";
import { useParams } from "react-router-dom";
import Footer from "../components/Footer";
import API from "../services/api"
const Chitietsanpham = () => {
  const { id } = useParams(); // lấy id từ URL
  const [product, setProduct] = useState(null);

 useEffect(() => {
  const fetchProduct = async () => {
    try {
      const res = await API.get(`/sanpham/${id}`);
      setProduct(res.data);
    } catch (error) {
      console.log(error);
    }
  };
  fetchProduct();
}, [id]);
  if (!product) return <p>Đang tải...</p>;

  const popup = usePopup();
  const handleAddToCart = async () => {
    try {
      let MaGH = localStorage.getItem("MaGH");
      const MaKH = localStorage.getItem("customerId");
      if (!MaGH) {
        const res = await API.post("/giohang/taogiohang", { MaKH });
        MaGH = res.data._id;
        localStorage.setItem("MaGH", MaGH);
      }
      await API.post("/giohang/them", {
        MaGH,
        MaSP: product._id,
        SoLuong: 1
      });
      popup("Đã thêm vào giỏ hàng!", "success");
    } catch (error) {
      popup("Lỗi khi thêm vào giỏ hàng!", "error");
      console.log(error);
    }
  };

  return (
    <>
      <div className="max-w-4xl mx-auto p-6">
        <div className="flex flex-col md:flex-row gap-8">
          {/* Hình ảnh sản phẩm */}
          <div className="flex-1">
            <img
              src={product.HinhAnhURL || "/placeholder.jpg"}
              alt={product.TenSP}
              className="w-full h-auto rounded-lg shadow-md"
            />
          </div>

          {/* Thông tin sản phẩm */}
          <div className="flex-1">
            <h1 className="text-3xl font-bold mb-4">{product.TenSP}</h1>
            <p className="text-gray-600 mb-2">Hãng: {product.MaThuongHieu?.TenThuongHieu}</p>
            <p className="text-gray-600 mb-2">Danh mục: {product.MaDanhMuc?.TenDanhMuc}</p>
            <p className="text-blue-600 text-2xl font-semibold mb-6">{typeof product.GiaBan === 'number' ? product.GiaBan.toLocaleString() : '0'} ₫</p>

            <button onClick={handleAddToCart} className="bg-yellow-400 hover:bg-yellow-500 text-black font-semibold px-6 py-2 rounded-md">
              Thêm vào giỏ hàng
            </button>
          </div>
        </div>

        {/* Mô tả sản phẩm */}
        <div className="mt-8">
          <h2 className="text-xl font-bold mb-2">Mô tả sản phẩm</h2>
          <p className="text-gray-700">{product.MoTa || "Chưa có mô tả."}</p>
        </div>
      </div>
      <Footer/>
    </>
  );
};

export default Chitietsanpham;
