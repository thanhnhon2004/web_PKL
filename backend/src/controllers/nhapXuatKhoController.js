const NhapXuatKho = require("../models/NhapXuatKho")

// Lấy danh sách nhập xuất kho
exports.getNhapXuatKho = async (req, res) => {
    try {

        const data = await NhapXuatKho.find()
            .populate("MaSP")
            .populate("MaQTV")

        res.json(data)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Lấy chi tiết
exports.getChiTietNhapXuat = async (req, res) => {
    try {

        const data = await NhapXuatKho.findById(req.params.id)
            .populate("MaSP")
            .populate("MaQTV")

        if (!data) {
            return res.status(404).json({ message: "Không tìm thấy dữ liệu" })
        }

        res.json(data)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Tạo nhập / xuất kho
exports.createNhapXuat = async (req, res) => {
    try {

        const nhapXuat = new NhapXuatKho({
            MaSP: req.body.MaSP,
            LoaiNX: req.body.LoaiNX,
            SoLuong: req.body.SoLuong,
            MaQTV: req.body.MaQTV
        })

        const data = await nhapXuat.save()

        res.status(201).json(data)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Cập nhật
exports.updateNhapXuat = async (req, res) => {
    try {

        const data = await NhapXuatKho.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!data) {
            return res.status(404).json({ message: "Không tìm thấy dữ liệu" })
        }

        res.json(data)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Xóa
exports.deleteNhapXuat = async (req, res) => {
    try {

        const data = await NhapXuatKho.findByIdAndDelete(req.params.id)

        if (!data) {
            return res.status(404).json({ message: "Không tìm thấy dữ liệu" })
        }

        res.json({ message: "Đã xóa thành công" })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}