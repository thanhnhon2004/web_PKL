const mongoose = require("mongoose")

const KhoHangSchema = new mongoose.Schema({

    TenKho: String,

    DiaChi: String

})

module.exports = mongoose.model("KhoHang", KhoHangSchema)