const mongoose = require("mongoose")

const GioHangSchema = new mongoose.Schema({

    MaKH: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "KhachHang",
        required: true
    },

    NgayTao: {
        type: Date,
        default: Date.now
    }

})

module.exports = mongoose.model("GioHang", GioHangSchema)