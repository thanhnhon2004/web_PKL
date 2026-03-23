const express = require("express")
const router = express.Router()

const chiTietDonHangController = require("../controllers/chiTietDonHangController")

// Lấy chi tiết theo đơn hàng
router.get("/:MaDH", chiTietDonHangController.getChiTietTheoDonHang)

// Thêm sản phẩm vào đơn hàng
router.post("/", chiTietDonHangController.themSanPhamVaoDonHang)

// Cập nhật số lượng
router.put("/:id", chiTietDonHangController.updateSoLuong)

// Xóa sản phẩm khỏi đơn hàng
router.delete("/:id", chiTietDonHangController.deleteChiTietDonHang)

module.exports = router