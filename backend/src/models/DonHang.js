const mongoose = require("mongoose")

const DonHangSchema = new mongoose.Schema({

    MaKH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "KhachHang"
    },

    NgayDat: {
        type: Date,
        default: Date.now
    },

    TongTien: Number,

    TrangThai: {
        type: String,
        enum: ["XacNhan", "DangGiao", "DaGiao", "Huy"],
        default: "XacNhan"
    },

    PhuongThucThanhToan: String

})

module.exports = mongoose.model("DonHang", DonHangSchema)