const mongoose = require("mongoose")

const ThuongHieuSchema = new mongoose.Schema({

    TenThuongHieu: {
        type: String,
        required: true
    }

})

module.exports = mongoose.model("ThuongHieu", ThuongHieuSchema)