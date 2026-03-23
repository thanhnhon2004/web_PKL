const mongoose = require("mongoose")

const DanhMucSchema = new mongoose.Schema({

    TenDanhMuc: {
        type: String,
        required: true
    }

})

module.exports = mongoose.model("DanhMuc", DanhMucSchema)