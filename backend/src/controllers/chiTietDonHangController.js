const ChiTietDonHang = require("../models/ChiTietDonHang")


// Lấy tất cả chi tiết của một đơn hàng
exports.getChiTietTheoDonHang = async (req, res) => {

    try {

        const chiTiet = await ChiTietDonHang.find({
            MaDH: req.params.MaDH
        })
        .populate("MaSP")

        res.json(chiTiet)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Thêm sản phẩm vào đơn hàng
exports.themSanPhamVaoDonHang = async (req, res) => {

    try {

        const { MaDH, MaSP, SoLuong, DonGia } = req.body

        const chiTiet = new ChiTietDonHang({

            MaDH,
            MaSP,
            SoLuong,
            DonGia

        })

        await chiTiet.save()

        res.status(201).json(chiTiet)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Cập nhật số lượng sản phẩm trong đơn hàng
exports.updateSoLuong = async (req, res) => {

    try {

        const chiTiet = await ChiTietDonHang.findByIdAndUpdate(

            req.params.id,

            {
                SoLuong: req.body.SoLuong
            },

            { new: true }

        )

        if (!chiTiet) {

            return res.status(404).json({
                message: "Không tìm thấy chi tiết đơn hàng"
            })

        }

        res.json(chiTiet)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}



// Xóa sản phẩm khỏi đơn hàng
exports.deleteChiTietDonHang = async (req, res) => {

    try {

        const chiTiet = await ChiTietDonHang.findByIdAndDelete(req.params.id)

        if (!chiTiet) {

            return res.status(404).json({
                message: "Không tìm thấy chi tiết đơn hàng"
            })

        }

        res.json({
            message: "Đã xóa sản phẩm khỏi đơn hàng"
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}