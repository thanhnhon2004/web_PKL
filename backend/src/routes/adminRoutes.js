const express = require("express")
const router = express.Router()

const adminController = require("../controllers/adminController")

// lấy danh sách admin
router.get("/", adminController.getAllAdmin)

// lấy admin theo MaTK (id tài khoản) - ĐƯA LÊN TRƯỚC để không bị che bởi :id
router.get("/tk/:maTK", adminController.getAdminByMaTK)

// lấy chi tiết admin
router.get("/:id", adminController.getChiTietAdmin)

// tạo admin
router.post("/", adminController.createAdmin)

// cập nhật admin
router.put("/:id", adminController.updateAdmin)


// xóa admin
router.delete("/:id", adminController.deleteAdmin)

// Khóa tài khoản (dùng chung cho admin/khách hàng)
router.put("/lock/:id", adminController.khoaTaiKhoan)
// Mở khóa tài khoản
router.put("/unlock/:id", adminController.moKhoaTaiKhoan)

module.exports = router