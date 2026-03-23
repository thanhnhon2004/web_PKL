const mongoose = require("mongoose")

const DanhGiaDonHangSchema = new mongoose.Schema({

    MaDH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DonHang"
    },

    MaKH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "KhachHang"
    },

    SoSao: {
        type: Number,
        min: 1,
        max: 5
    },

    BinhLuan: String,

    NgayTao: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("DanhGiaDonHang", DanhGiaDonHangSchema)