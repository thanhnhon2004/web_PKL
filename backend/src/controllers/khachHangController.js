// Lấy khách hàng theo MaTK (id tài khoản)
exports.getKhachHangByAccount = async (req, res) => {
    try {
        const khachHang = await KhachHang.findOne({ MaTK: req.params.maTK });
        if (!khachHang) {
            return res.status(404).json({ message: "Không tìm thấy khách hàng với MaTK này" });
        }
        res.json(khachHang);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};
const KhachHang = require("../models/KhachHang")

// Lấy tất cả khách hàng (Admin)
exports.getAllKhachHang = async (req, res) => {

    try {

        const khachHangs = await KhachHang.find()
        .populate("MaTK")

        res.json(khachHangs)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Lấy chi tiết khách hàng
exports.getChiTietKhachHang = async (req, res) => {

    try {

        const khachHang = await KhachHang.findById(req.params.id)
        .populate("MaTK")

        if (!khachHang) {

            return res.status(404).json({
                message: "Không tìm thấy khách hàng"
            })

        }

        res.json(khachHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Tạo khách hàng
exports.createKhachHang = async (req, res) => {

    try {

        const { MaTK, HoTen, SoDienThoai, DiaChi, NgaySinh } = req.body

        const khachHang = new KhachHang({

            MaTK,
            HoTen,
            SoDienThoai,
            DiaChi,
            NgaySinh

        })

        await khachHang.save()

        res.status(201).json(khachHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Cập nhật thông tin khách hàng
exports.updateKhachHang = async (req, res) => {

    try {

        const khachHang = await KhachHang.findByIdAndUpdate(

            req.params.id,

            {
                HoTen: req.body.HoTen,
                SoDienThoai: req.body.SoDienThoai,
                DiaChi: req.body.DiaChi,
                NgaySinh: req.body.NgaySinh
            },

            { new: true }

        )

        if (!khachHang) {

            return res.status(404).json({
                message: "Không tìm thấy khách hàng"
            })

        }

        res.json(khachHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Xóa khách hàng
exports.deleteKhachHang = async (req, res) => {

    try {

        const khachHang = await KhachHang.findByIdAndDelete(req.params.id)

        if (!khachHang) {

            return res.status(404).json({
                message: "Không tìm thấy khách hàng"
            })

        }

        res.json({
            message: "Đã xóa khách hàng"
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}
// cập nhật thông tin cá nhân
exports.capNhatThongTin = async (req,res)=>{
    try{

        const khachHang = await KhachHang.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.json(khachHang)

    }catch(error){
        res.status(500).json({message:"Lỗi server"})
    }
}