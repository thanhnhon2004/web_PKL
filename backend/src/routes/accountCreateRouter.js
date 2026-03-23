const express = require("express");
const router = express.Router();
const TaiKhoan = require("../models/TaiKhoan");
const Admin = require("../models/Admin");
const KhachHang = require("../models/KhachHang");
const bcrypt = require("bcryptjs");

// API tổng hợp tạo tài khoản (admin hoặc khách hàng)
router.post("/create-account", async (req, res) => {
  try {
    const { Email, MatKhau, LoaiTK, HoTen, VaiTro, SoDienThoai, DiaChi, NgaySinh } = req.body;
    if (!Email || !MatKhau || !LoaiTK || !HoTen) {
      return res.status(400).json({ message: "Thiếu thông tin bắt buộc" });
    }
    const existing = await TaiKhoan.findOne({ Email });
    if (existing) return res.status(400).json({ message: "Email đã tồn tại" });
    const hash = await bcrypt.hash(MatKhau, 10);
    const tk = await TaiKhoan.create({
      Email,
      MatKhauHash: hash,
      LoaiTK,
      TrangThai: "HoatDong"
    });
    if (LoaiTK === "Admin") {
      if (!VaiTro) return res.status(400).json({ message: "Thiếu VaiTro cho admin" });
      const admin = await Admin.create({ MaTK: tk._id, HoTen, VaiTro });
      return res.status(201).json({ taiKhoan: tk, admin });
    } else if (LoaiTK === "KhachHang") {
      const kh = await KhachHang.create({ MaTK: tk._id, HoTen, SoDienThoai, DiaChi, NgaySinh });
      return res.status(201).json({ taiKhoan: tk, khachHang: kh });
    } else {
      return res.status(400).json({ message: "LoaiTK không hợp lệ" });
    }
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
});

module.exports = router;
