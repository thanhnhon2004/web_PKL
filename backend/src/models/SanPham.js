const mongoose = require("mongoose")

const SanPhamSchema = new mongoose.Schema({

    TenSP: {
        type: String,
        required: true
    },

    MaThuongHieu: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "ThuongHieu"
    },

    MaDanhMuc: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "DanhMuc"
    },

    GiaBan: {
        type: Number,
        required: true
    },

    SoLuongTon: {
        type: Number,
        default: 0
    },

    MoTa: String,

    HinhAnhURL: String,

    NgayTao: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("SanPham", SanPhamSchema)