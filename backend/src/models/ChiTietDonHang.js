const mongoose = require("mongoose")

const ChiTietDonHangSchema = new mongoose.Schema({

    MaDH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DonHang"
    },

    MaSP: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "SanPham"
    },

    SoLuong: Number,

    DonGia: Number

})

module.exports = mongoose.model("ChiTietDonHang", ChiTietDonHangSchema)