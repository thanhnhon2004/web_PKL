const mongoose = require("mongoose")

const KhachHangSchema = new mongoose.Schema({

    MaTK: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TaiKhoan",
        required: true
    },

    HoTen: {
        type: String,
        required: true
    },

    SoDienThoai: String,

    DiaChi: String,

    NgaySinh: Date,

    NgayTao: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("KhachHang", KhachHangSchema)