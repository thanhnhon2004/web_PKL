const mongoose = require("mongoose");
const bcrypt = require("bcryptjs");
const TaiKhoan = require("../models/TaiKhoan");
const Admin = require("../models/Admin");

mongoose.connect("mongodb://127.0.0.1:27017/tenor");

async function seedAdmin() {
  try {
    // Xóa tài khoản admin cũ nếu có
    await TaiKhoan.deleteOne({ Email: "admin@gmail.com" });
    // Tạo tài khoản
    const hash = await bcrypt.hash("admin123", 10);
    const tk = await TaiKhoan.create({
      Email: "admin@gmail.com",
      MatKhauHash: hash,
      LoaiTK: "Admin",
      TrangThai: "HoatDong"
    });
    // Tạo admin
    await Admin.create({
      MaTK: tk._id,
      HoTen: "Admin hệ thống",
      VaiTro: "SuperAdmin"
    });
    console.log("Đã tạo tài khoản admin thành công!");
    process.exit();
  } catch (err) {
    console.error(err);
    process.exit(1);
  }
}

seedAdmin();
