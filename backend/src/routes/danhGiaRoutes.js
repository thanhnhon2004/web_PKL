const express = require("express")
const router = express.Router()

const danhGiaController = require("../controllers/danhGiaDonHangController")

// lấy tất cả đánh giá
router.get("/", danhGiaController.getAllDanhGia)

// lấy đánh giá theo đơn hàng
router.get("/donhang/:MaDH", danhGiaController.getDanhGiaTheoDonHang)

// tạo đánh giá
router.post("/", danhGiaController.createDanhGia)

// cập nhật đánh giá
router.put("/:id", danhGiaController.updateDanhGia)

// xóa đánh giá
router.delete("/:id", danhGiaController.deleteDanhGia)

module.exports = router