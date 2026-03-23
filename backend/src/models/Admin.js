const mongoose = require("mongoose")

const AdminSchema = new mongoose.Schema({

    MaTK: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "TaiKhoan",
        required: true
    },

    HoTen: {
        type: String,
        required: true
    },

    VaiTro: {
        type: String,
        enum: ["SuperAdmin", "QuanLySanPham", "QuanLyDonHang"]
    }

})

module.exports = mongoose.model("Admin", AdminSchema)