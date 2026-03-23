// Cập nhật thông tin tài khoản (admin hoặc khách hàng)
exports.updateAccount = async (req, res) => {
  try {
    const { HoTen, Email, LoaiTK, VaiTro, SoDienThoai, DiaChi, TrangThai } = req.body;
    const id = req.params.id;
    console.log("[updateAccount] req.body:", req.body);
    console.log("[updateAccount] id:", id);
    // Kiểm tra tài khoản tồn tại
    const tk = await TaiKhoan.findById(id);
    if (!tk) {
      console.error("[updateAccount] Không tìm thấy tài khoản với id:", id);
      return res.status(404).json({ message: "Không tìm thấy tài khoản" });
    }
    // Chỉ update các trường có giá trị
    const updateTK = {};
    if (Email) updateTK.Email = Email;
    if (LoaiTK) updateTK.LoaiTK = LoaiTK;
    if (TrangThai) updateTK.TrangThai = TrangThai;
    console.log("[updateAccount] updateTK:", updateTK);
    const updatedTK = await TaiKhoan.findByIdAndUpdate(id, updateTK, { new: true });
    let info = { ...updatedTK._doc };
    if (LoaiTK === "Admin") {
      // Cập nhật admin nếu có
      const admin = await Admin.findOneAndUpdate(
        { MaTK: id },
        { ...(HoTen && { HoTen }), ...(VaiTro && { VaiTro }) },
        { new: true }
      );
      console.log("[updateAccount] admin:", admin);
      if (admin) {
        info = { ...info, HoTen: admin.HoTen, VaiTro: admin.VaiTro };
      }
    } else if (LoaiTK === "KhachHang") {
      // Cập nhật khách hàng nếu có
      const kh = await KhachHang.findOneAndUpdate(
        { MaTK: id },
        { ...(HoTen && { HoTen }), ...(SoDienThoai && { SoDienThoai }), ...(DiaChi && { DiaChi }) },
        { new: true }
      );
      console.log("[updateAccount] khachHang:", kh);
      if (kh) {
        info = { ...info, HoTen: kh.HoTen, SoDienThoai: kh.SoDienThoai, DiaChi: kh.DiaChi };
      }
    }
    delete info.MatKhauHash;
    res.json(info);
  } catch (err) {
    console.error("[updateAccount] Lỗi cập nhật tài khoản:", err);
    res.status(500).json({ message: "Lỗi server", error: err.message, stack: err.stack });
  }
};
const TaiKhoan = require("../models/TaiKhoan");
const Admin = require("../models/Admin");
const KhachHang = require("../models/KhachHang");

// Lấy tất cả tài khoản, kèm thông tin admin/khách hàng nếu có
exports.getAllAccounts = async (req, res) => {
  try {
    // Lấy tất cả tài khoản
    const accounts = await TaiKhoan.find().lean();
    // Lấy tất cả admin và khách hàng để join thủ công
    const admins = await Admin.find().lean();
    const khachHangs = await KhachHang.find().lean();
    // Map MaTK sang thông tin admin/khach
    const adminMap = {};
    admins.forEach(a => { adminMap[a.MaTK.toString()] = a; });
    const khMap = {};
    khachHangs.forEach(kh => { khMap[kh.MaTK.toString()] = kh; });
    // Gộp dữ liệu
    const result = accounts.map(acc => {
      let info = { ...acc };
      if (acc.LoaiTK === "Admin" && adminMap[acc._id.toString()]) {
        info = { ...info, ...adminMap[acc._id.toString()] };
      }
      if (acc.LoaiTK === "KhachHang" && khMap[acc._id.toString()]) {
        info = { ...info, ...khMap[acc._id.toString()] };
      }
      // Ẩn hash mật khẩu
      delete info.MatKhauHash;
      return info;
    });
    res.json(result);
  } catch (err) {
    res.status(500).json({ message: "Lỗi server", error: err.message });
  }
};
