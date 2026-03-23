const DanhGiaDonHang = require("../models/DanhGiaDonHang")


// Lấy tất cả đánh giá
exports.getAllDanhGia = async (req, res) => {

    try {

        const danhGia = await DanhGiaDonHang.find()
        .populate("MaDH")
        .populate("MaKH")

        res.json(danhGia)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Lấy đánh giá theo đơn hàng
exports.getDanhGiaTheoDonHang = async (req, res) => {

    try {

        const danhGia = await DanhGiaDonHang.find({
            MaDH: req.params.MaDH
        }).populate("MaKH")

        res.json(danhGia)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Tạo đánh giá
exports.createDanhGia = async (req, res) => {

    try {

        const { MaDH, MaKH, SoSao, BinhLuan } = req.body

        const danhGia = new DanhGiaDonHang({

            MaDH,
            MaKH,
            SoSao,
            BinhLuan

        })

        await danhGia.save()

        res.status(201).json(danhGia)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Cập nhật đánh giá
exports.updateDanhGia = async (req, res) => {

    try {

        const danhGia = await DanhGiaDonHang.findByIdAndUpdate(

            req.params.id,

            {
                SoSao: req.body.SoSao,
                BinhLuan: req.body.BinhLuan
            },

            { new: true }

        )

        if (!danhGia) {

            return res.status(404).json({
                message: "Không tìm thấy đánh giá"
            })

        }

        res.json(danhGia)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Xóa đánh giá
exports.deleteDanhGia = async (req, res) => {

    try {

        const danhGia = await DanhGiaDonHang.findByIdAndDelete(req.params.id)

        if (!danhGia) {

            return res.status(404).json({
                message: "Không tìm thấy đánh giá"
            })

        }

        res.json({
            message: "Đã xóa đánh giá"
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}