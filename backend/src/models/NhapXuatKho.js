const mongoose = require("mongoose")

const NhapXuatKhoSchema = new mongoose.Schema({

    MaSP: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SanPham"
    },

    LoaiNX: {
        type: String,
        enum: ["Nhap", "Xuat"]
    },

    SoLuong: Number,

    NgayThucHien: {
        type: Date,
        default: Date.now
    },

    MaQTV: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QuanTriVien"
    }

})

module.exports = mongoose.model("NhapXuatKho", NhapXuatKhoSchema)