const GioHang = require("../models/GioHang")
const ChiTietGioHang = require("../models/ChiTietGioHang")
// Lấy danh sách giỏ hàng
exports.getGioHang = async (req, res) => {
    try {
        const gioHang = await GioHang.find()
            .populate("MaKH")
        res.json(gioHang)
    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Lấy chi tiết giỏ hàng
exports.getChiTietGioHang = async (req, res) => {
    try {

        const gioHang = await GioHang.findById(req.params.id)
            .populate("MaKH")

        if (!gioHang) {
            return res.status(404).json({ message: "Không tìm thấy giỏ hàng" })
        }

        res.json(gioHang)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}
// Tạo giỏ hàng
exports.createGioHang = async (req, res) => {
    try {

        const gioHang = new GioHang({
            MaKH: req.body.MaKH
        })

        const gioHangMoi = await gioHang.save()

        res.status(201).json(gioHangMoi)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}
// Cập nhật giỏ hàng
exports.updateGioHang = async (req, res) => {
    try {

        const gioHang = await GioHang.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!gioHang) {
            return res.status(404).json({ message: "Không tìm thấy giỏ hàng" })
        }

        res.json(gioHang)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Xóa giỏ hàng
exports.deleteGioHang = async (req, res) => {
    try {

        const gioHang = await GioHang.findByIdAndDelete(req.params.id)

        if (!gioHang) {
            return res.status(404).json({ message: "Không tìm thấy giỏ hàng" })
        }

        res.json({ message: "Đã xóa giỏ hàng" })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}
// thêm sản phẩm vào giỏ
exports.themVaoGioHang = async (req,res)=>{
    try {
        const { MaGH, MaSP, SoLuong } = req.body;
        // Kiểm tra sản phẩm đã có trong giỏ chưa
        let item = await ChiTietGioHang.findOne({ MaGH, MaSP });
        if (item) {
            // Nếu đã có thì tăng số lượng
            item.SoLuong += SoLuong;
            await item.save();
            res.status(200).json(item);
        } else {
            // Nếu chưa có thì thêm mới
            item = await ChiTietGioHang.create({ MaGH, MaSP, SoLuong });
            res.status(201).json(item);
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
}
// xem sản phẩm trong giỏ
exports.getSanPhamTrongGio = async (req,res)=>{
    try {
        const items = await ChiTietGioHang.find({
            MaGH: req.params.MaGH
        }).populate("MaSP");
        // Tính tổng giá cho từng sản phẩm, dùng GiaBan
        const result = items.map(item => {
            const gia = item.MaSP?.GiaBan || 0;
            const tongGia = gia * item.SoLuong;
            return {
                ...item.toObject(),
                tongGia,
                GiaBan: gia
            };
        });
        res.json(result);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
}
// Tăng số lượng sản phẩm trong giỏ
exports.tangSoLuong = async (req, res) => {
    try {
        const { id } = req.params; // id của ChiTietGioHang
        const item = await ChiTietGioHang.findById(id);
        if (!item) return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ" });
        item.SoLuong += 1;
        await item.save();
        res.json(item);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};

// Giảm số lượng sản phẩm trong giỏ, nếu về 0 thì xóa luôn
exports.giamSoLuong = async (req, res) => {
    try {
        const { id } = req.params; // id của ChiTietGioHang
        const item = await ChiTietGioHang.findById(id);
        if (!item) return res.status(404).json({ message: "Không tìm thấy sản phẩm trong giỏ" });
        item.SoLuong -= 1;
        if (item.SoLuong <= 0) {
            await ChiTietGioHang.findByIdAndDelete(id);
            return res.json({ message: "Đã xóa sản phẩm khỏi giỏ" });
        } else {
            await item.save();
            res.json(item);
        }
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};
// xóa sản phẩm khỏi giỏ
exports.xoaSanPhamKhoiGio = async (req,res)=>{
    try{

        await ChiTietGioHang.findByIdAndDelete(req.params.id)

        res.json({
            message:"Đã xóa sản phẩm khỏi giỏ"
        })

    }catch(error){
        res.status(500).json({message:"Lỗi server"})
    }
}