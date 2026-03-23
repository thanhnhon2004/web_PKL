const TaiKhoan = require("../models/TaiKhoan");
const Admin = require("../models/Admin");
const KhachHang = require("../models/KhachHang");
const mongoose = require("mongoose");

// Xóa tài khoản (và bản ghi admin/khách hàng liên quan)
exports.deleteAccount = async (req, res) => {
  try {
    const id = req.params.id;
    const objectId = new mongoose.Types.ObjectId(id);
    // Xóa bản ghi admin nếu có
    await Admin.deleteOne({ MaTK: objectId });
    // Xóa bản ghi khách hàng nếu có
    await KhachHang.deleteOne({ MaTK: objectId });
    // Xóa tài khoản chính
    await TaiKhoan.findByIdAndDelete(id);
    res.json({ message: "Đã xóa tài khoản thành công" });
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
