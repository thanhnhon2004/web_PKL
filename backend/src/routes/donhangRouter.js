const express = require("express")
const router = express.Router()
const donHangController = require("../controllers/donHangController");
// Xử lý callback từ VNPay
router.get("/vnpay_return", donHangController.vnpayReturn)
// Thanh toán online VNPay
router.post("/thanh-toan-vnpay", donHangController.thanhToanVNPay)
router.get("/", donHangController.getAllDonHang)

router.get("/:id", donHangController.getChiTietDonHang)

router.get("/khach-hang/:MaKH", donHangController.getDonHangTheoKhachHang)

router.post("/", donHangController.createDonHang)

router.put("/:id", donHangController.updateTrangThaiDonHang)

router.delete("/:id", donHangController.huyDonHang)

// Thanh toán (tạo đơn hàng + chi tiết đơn hàng)
router.post("/thanh-toan", donHangController.thanhToan)

// Lịch sử đơn hàng đã giao
router.get("/lich-su/:MaKH", donHangController.lichSuDonHang)

module.exports = router