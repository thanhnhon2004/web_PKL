const mongoose = require("mongoose")

const TaiKhoanSchema = new mongoose.Schema({

    Email: {
        type: String,
        required: true,
        unique: true
    },

    MatKhauHash: {
        type: String,
        required: true
    },

    LoaiTK: {
        type: String,
        enum: ["KhachHang", "Admin"],
        required: true
    },

    TrangThai: {
        type: String,
        enum: ["HoatDong", "Khoa"],
        default: "HoatDong"
    },

    NgayTao: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("TaiKhoan", TaiKhoanSchema)