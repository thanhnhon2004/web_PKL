
const express = require("express")
const router = express.Router()


const khachHangController = require("../controllers/khachHangController")

// lấy khách hàng theo MaTK (id tài khoản)
router.get("/by-account/:maTK", khachHangController.getKhachHangByAccount)

// lấy tất cả khách hàng
router.get("/", khachHangController.getAllKhachHang)

// lấy chi tiết khách hàng
router.get("/:id", khachHangController.getChiTietKhachHang)

// tạo khách hàng
router.post("/", khachHangController.createKhachHang)

// cập nhật khách hàng
router.put("/:id", khachHangController.updateKhachHang)

// xóa khách hàng
router.delete("/:id", khachHangController.deleteKhachHang)

module.exports = router