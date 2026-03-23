const mongoose = require("mongoose")

const ChiTietGioHangSchema = new mongoose.Schema({

    MaGH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "GioHang"
    },

    MaSP: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SanPham"
    },

    SoLuong: {
        type: Number,
        default: 1
    }

})

module.exports = mongoose.model("ChiTietGioHang", ChiTietGioHangSchema)