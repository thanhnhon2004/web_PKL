const KhoHang = require("../models/KhoHang")

// Lấy tất cả kho
exports.getKho = async (req, res) => {
    try {

        const kho = await KhoHang.find()

        res.json(kho)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Lấy chi tiết kho
exports.getChiTietKho = async (req, res) => {
    try {

        const kho = await KhoHang.findById(req.params.id)

        if (!kho) {
            return res.status(404).json({ message: "Không tìm thấy kho" })
        }

        res.json(kho)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Tạo kho mới
exports.createKho = async (req, res) => {
    try {

        const kho = new KhoHang({
            TenKho: req.body.TenKho,
            DiaChi: req.body.DiaChi
        })

        const khoMoi = await kho.save()

        res.status(201).json(khoMoi)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Cập nhật kho
exports.updateKho = async (req, res) => {
    try {

        const kho = await KhoHang.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!kho) {
            return res.status(404).json({ message: "Không tìm thấy kho" })
        }

        res.json(kho)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Xóa kho
exports.deleteKho = async (req, res) => {
    try {

        const kho = await KhoHang.findByIdAndDelete(req.params.id)

        if (!kho) {
            return res.status(404).json({ message: "Không tìm thấy kho" })
        }

        res.json({ message: "Đã xóa kho thành công" })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}