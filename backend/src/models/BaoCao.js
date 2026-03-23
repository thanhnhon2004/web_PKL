const mongoose = require("mongoose")

const BaoCaoSchema = new mongoose.Schema({

    LoaiBaoCao: String,

    NoiDung: String,

    NgayTao: {
        type: Date,
        default: Date.now
    },

    MaQTV: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "QuanTriVien"
    }

})

module.exports = mongoose.model("BaoCao", BaoCaoSchema)