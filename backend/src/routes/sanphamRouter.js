const express = require("express")
const router = express.Router()
const sanphamController = require("../controllers/SanPhamController");
router.get("/sanpham",sanphamController.getAllSanPham);
router.get("/sanpham/:id", sanphamController.getSanPhamById);
router.post("/sanpham", sanphamController.createSanPham);
router.put("/sanpham/:id", sanphamController.updateSanPham);
router.delete("/sanpham/:id", sanphamController.deleteSanPham);
module.exports = router;