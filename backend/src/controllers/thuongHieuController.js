/*
thường có các chức năng:

Lấy danh sách thương hiệu

Lấy chi tiết thương hiệu

Tạo thương hiệu

Cập nhật thương hiệu

Xóa thương hiệu
*/
const Brand = require("../models/ThuongHieu");
// 1. Lấy danh sách thương hiệu
exports.getAllThuongHieu = async (req, res) => {
    try {

        const brands = await Brand.find();

        res.json(brands);

    } catch (error) {
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};


// 2. Lấy chi tiết thương hiệu
exports.getThuongHieuById = async (req, res) => {
    try {

        const brand = await Brand.findById(req.params.id);

        if (!brand) {
            return res.status(404).json({
                message: "Không tìm thấy thương hiệu"
            });
        }

        res.json(brand);

    } catch (error) {
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};


// 3. Tạo thương hiệu
exports.createThuongHieu = async (req, res) => {
    try {

        const brand = new Brand({
            name: req.body.name,
            description: req.body.description
        });

        const newBrand = await brand.save();

        res.status(201).json(newBrand);

    } catch (error) {
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};


// 4. Cập nhật thương hiệu
exports.updateThuongHieu = async (req, res) => {
    try {

        const brand = await Brand.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        );

        res.json(brand);

    } catch (error) {
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};


// 5. Xóa thương hiệu
exports.deleteThuongHieu = async (req, res) => {
    try {

        await Brand.findByIdAndDelete(req.params.id);

        res.json({
            message: "Xóa thương hiệu thành công"
        });

    } catch (error) {
        res.status(500).json({
            message: "Lỗi server"
        });
    }
};