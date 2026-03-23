// Lấy admin theo MaTK (id tài khoản)
const mongoose = require("mongoose");
exports.getAdminByMaTK = async (req, res) => {
    try {
        const maTK = req.params.maTK;
        // Đảm bảo so sánh dưới dạng ObjectId
        const admin = await Admin.findOne({ MaTK: new mongoose.Types.ObjectId(maTK) });
        if (!admin) {
            return res.status(404).json({ message: "Không tìm thấy admin" });
        }
        res.json(admin);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};
const Admin = require("../models/Admin")

// Lấy tất cả admin
exports.getAllAdmin = async (req, res) => {

    try {

        const admins = await Admin.find()
        .populate("MaTK")

        res.json(admins)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Lấy chi tiết admin
exports.getChiTietAdmin = async (req, res) => {

    try {

        const admin = await Admin.findById(req.params.id)
        .populate("MaTK")

        if (!admin) {

            return res.status(404).json({
                message: "Không tìm thấy admin"
            })

        }

        res.json(admin)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Tạo admin
exports.createAdmin = async (req, res) => {

    try {

        const { MaTK, HoTen, VaiTro } = req.body

        const admin = new Admin({

            MaTK,
            HoTen,
            VaiTro

        })

        await admin.save()

        res.status(201).json(admin)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Cập nhật admin
exports.updateAdmin = async (req, res) => {

    try {

        const admin = await Admin.findByIdAndUpdate(

            req.params.id,

            {
                HoTen: req.body.HoTen,
                VaiTro: req.body.VaiTro
            },

            { new: true }

        )

        if (!admin) {

            return res.status(404).json({
                message: "Không tìm thấy admin"
            })

        }

        res.json(admin)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}


// Xóa admin
exports.deleteAdmin = async (req, res) => {

    try {

        const admin = await Admin.findByIdAndDelete(req.params.id)

        if (!admin) {

            return res.status(404).json({
                message: "Không tìm thấy admin"
            })

        }

        res.json({
            message: "Đã xóa admin"
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}
// khóa tài khoản
exports.khoaTaiKhoan = async (req,res)=>{
    try{

        const taiKhoan = await TaiKhoan.findByIdAndUpdate(
            req.params.id,
            {TrangThai:"Khoa"},
            {new:true}
        )

        res.json(taiKhoan)

    }catch(error){
        res.status(500).json({message:"Lỗi server"})
    }
}
// mở khóa tài khoản
exports.moKhoaTaiKhoan = async (req,res)=>{
    try{

        const taiKhoan = await TaiKhoan.findByIdAndUpdate(
            req.params.id,
            {TrangThai:"HoatDong"},
            {new:true}
        )

        res.json(taiKhoan)

    }catch(error){
        res.status(500).json({message:"Lỗi server"})
    }
}