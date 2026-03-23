const express = require("express");
const router = express.Router();
const baoCaoController = require("../controllers/baoCaoController");
const ExcelJS = require("exceljs");

// Xuất báo cáo Excel
router.get("/xuat-excel", baoCaoController.xuatBaoCaoExcel);
// Thống kê khách hàng
router.get("/thong-ke-khach-hang", baoCaoController.thongKeKhachHang);
// Thống kê doanh thu cho biểu đồ
router.get("/doanh-thu-bieu-do", baoCaoController.thongKeDoanhThuBieuDo);
// Top sản phẩm bán chạy
router.get("/top-san-pham", baoCaoController.topSanPhamBanChay);

router.get("/", baoCaoController.getBaoCao);
router.get("/:id", baoCaoController.getChiTietBaoCao);
router.post("/", baoCaoController.createBaoCao);
router.put("/:id", baoCaoController.updateBaoCao);
router.delete("/:id", baoCaoController.deleteBaoCao);

module.exports = router;