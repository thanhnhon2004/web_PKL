const express = require("express");
const router = express.Router();
const gioHangController = require("../controllers/gioHangController");

// Thêm sản phẩm vào giỏ
router.post("/them", gioHangController.themVaoGioHang);

// Lấy danh sách sản phẩm trong giỏ (theo MaGH)
router.get("/gio/:MaGH", gioHangController.getSanPhamTrongGio);

// Tăng số lượng sản phẩm trong giỏ
router.put("/tang/:id", gioHangController.tangSoLuong);
// Giảm số lượng sản phẩm trong giỏ
router.put("/giam/:id", gioHangController.giamSoLuong);

// Xóa sản phẩm khỏi giỏ (theo id của ChiTietGioHang)
router.delete("/item/:id", gioHangController.xoaSanPhamKhoiGio);

// CRUD giỏ hàng
router.get("/", gioHangController.getGioHang);
router.get("/:id", gioHangController.getChiTietGioHang);
router.post("/taogiohang", gioHangController.createGioHang);
router.put("/:id", gioHangController.updateGioHang);
router.delete("/:id", gioHangController.deleteGioHang);

module.exports = router;
