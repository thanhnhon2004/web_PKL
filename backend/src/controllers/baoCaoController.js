const KhachHang = require("../models/KhachHang");
const TaiKhoan = require("../models/TaiKhoan");
const ExcelJS = require("exceljs");
// API xuất báo cáo doanh thu và top sản phẩm ra Excel
exports.xuatBaoCaoExcel = async (req, res) => {
    try {
        // Lấy dữ liệu doanh thu
        const { type = 'month', from, to } = req.query;
        // Doanh thu
        const doanhThuData = await exports.thongKeDoanhThuBieuDoInternal(type, from, to);
        // Top sản phẩm
        const topSanPham = await exports.topSanPhamBanChayInternal(5, from, to);

        const workbook = new ExcelJS.Workbook();
        const sheet1 = workbook.addWorksheet("DoanhThu");
        sheet1.addRow(["Năm", "Tháng", "Ngày", "Doanh thu", "Số đơn"]);
        doanhThuData.forEach(row => {
            sheet1.addRow([
                row._id.year,
                row._id.month || "",
                row._id.day || "",
                row.doanhThu,
                row.count
            ]);
        });
        const sheet2 = workbook.addWorksheet("TopSanPham");
        sheet2.addRow(["Tên sản phẩm", "Số lượng bán"]);
        topSanPham.forEach(sp => {
            sheet2.addRow([sp.TenSP, sp.soLuongBan]);
        });
        res.setHeader(
            "Content-Type",
            "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
        );
        res.setHeader(
            "Content-Disposition",
            `attachment; filename=bao_cao_${Date.now()}.xlsx`
        );
        await workbook.xlsx.write(res);
        res.end();
    } catch (error) {
        res.status(500).json({ message: "Lỗi xuất báo cáo" });
    }
};

// Hàm nội bộ cho API xuất Excel
exports.thongKeDoanhThuBieuDoInternal = async (type, from, to) => {
    let match = { TrangThai: "DaGiao" };
    if (from || to) {
        match.NgayDat = {};
        if (from) match.NgayDat.$gte = new Date(from);
        if (to) match.NgayDat.$lte = new Date(to);
    }
    let group = {};
    if (type === 'day') {
        group = {
            _id: { year: { $year: "$NgayDat" }, month: { $month: "$NgayDat" }, day: { $dayOfMonth: "$NgayDat" } },
            doanhThu: { $sum: "$TongTien" },
            count: { $sum: 1 }
        };
    } else if (type === 'year') {
        group = {
            _id: { year: { $year: "$NgayDat" } },
            doanhThu: { $sum: "$TongTien" },
            count: { $sum: 1 }
        };
    } else {
        group = {
            _id: { year: { $year: "$NgayDat" }, month: { $month: "$NgayDat" } },
            doanhThu: { $sum: "$TongTien" },
            count: { $sum: 1 }
        };
    }
    return await DonHang.aggregate([
        { $match: match },
        { $group: group },
        { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } }
    ]);
};

exports.topSanPhamBanChayInternal = async (limit = 5, from, to) => {
    // Lấy các đơn hàng đã giao
    const donHangs = await DonHang.find({ TrangThai: "DaGiao" });
    const donHangIds = donHangs.map(dh => dh._id);
    // Lấy chi tiết đơn hàng thuộc các đơn đã giao
    const chiTiet = await ChiTietDonHang.find({ MaDH: { $in: donHangIds } });
    // Tính tổng số lượng theo sản phẩm
    const spMap = {};
    for (const ct of chiTiet) {
        const id = ct.MaSP.toString();
        if (!spMap[id]) spMap[id] = 0;
        spMap[id] += ct.SoLuong;
    }
    // Lấy thông tin sản phẩm
    const spIds = Object.keys(spMap);
    let sanPhams = await SanPham.find({ _id: { $in: spIds } });
    // Gắn số lượng đã bán vào sản phẩm
    sanPhams = sanPhams.map(sp => ({
        ...sp.toObject(),
        soLuongBan: spMap[sp._id.toString()] || 0
    }));
    // Sắp xếp và lấy top
    sanPhams.sort((a, b) => b.soLuongBan - a.soLuongBan);
    return sanPhams.slice(0, Number(limit));
};

// API thống kê khách hàng
exports.thongKeKhachHang = async (req, res) => {
    try {
        // Tổng số khách hàng
        const tong = await KhachHang.countDocuments();
        // Khách hàng mới trong tháng
        const now = new Date();
        const firstDay = new Date(now.getFullYear(), now.getMonth(), 1);
        const khachHangMoi = await KhachHang.countDocuments({ NgayTao: { $gte: firstDay } });
        // Khách hàng bị khóa
        const khoa = await TaiKhoan.countDocuments({ LoaiTK: "KhachHang", TrangThai: "Khoa" });
        // Khách hàng hoạt động
        const hoatDong = await TaiKhoan.countDocuments({ LoaiTK: "KhachHang", TrangThai: "HoatDong" });
        res.json({ tong, khachHangMoi, khoa, hoatDong });
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};
const DonHang = require("../models/DonHang");
const ChiTietDonHang = require("../models/ChiTietDonHang");
const SanPham = require("../models/SanPham");
// Thống kê doanh thu theo ngày/tháng/năm
exports.thongKeDoanhThuBieuDo = async (req, res) => {
    try {
        // type: 'day' | 'month' | 'year', default: 'month'
        const { type = 'month', from, to } = req.query;
        let match = { TrangThai: "DaGiao" };
        if (from || to) {
            match.NgayDat = {};
            if (from) match.NgayDat.$gte = new Date(from);
            if (to) match.NgayDat.$lte = new Date(to);
        }
        let group = {};
        if (type === 'day') {
            group = {
                _id: { year: { $year: "$NgayDat" }, month: { $month: "$NgayDat" }, day: { $dayOfMonth: "$NgayDat" } },
                doanhThu: { $sum: "$TongTien" },
                count: { $sum: 1 }
            };
        } else if (type === 'year') {
            group = {
                _id: { year: { $year: "$NgayDat" } },
                doanhThu: { $sum: "$TongTien" },
                count: { $sum: 1 }
            };
        } else {
            group = {
                _id: { year: { $year: "$NgayDat" }, month: { $month: "$NgayDat" } },
                doanhThu: { $sum: "$TongTien" },
                count: { $sum: 1 }
            };
        }
        const data = await DonHang.aggregate([
            { $match: match },
            { $group: group },
            { $sort: { "_id.year": 1, "_id.month": 1, "_id.day": 1 } }
        ]);
        res.json(data);
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};

// Top sản phẩm bán chạy
exports.topSanPhamBanChay = async (req, res) => {
    try {
        const { limit = 5, from, to } = req.query;
        let match = {};
        if (from || to) {
            match.createdAt = {};
            if (from) match.createdAt.$gte = new Date(from);
            if (to) match.createdAt.$lte = new Date(to);
        }
        // Lấy các đơn hàng đã giao
        const donHangs = await DonHang.find({ TrangThai: "DaGiao" });
        const donHangIds = donHangs.map(dh => dh._id);
        // Lấy chi tiết đơn hàng thuộc các đơn đã giao
        const chiTiet = await ChiTietDonHang.find({ MaDH: { $in: donHangIds } });
        // Tính tổng số lượng theo sản phẩm
        const spMap = {};
        for (const ct of chiTiet) {
            const id = ct.MaSP.toString();
            if (!spMap[id]) spMap[id] = 0;
            spMap[id] += ct.SoLuong;
        }
        // Lấy thông tin sản phẩm
        const spIds = Object.keys(spMap);
        let sanPhams = await SanPham.find({ _id: { $in: spIds } });
        // Gắn số lượng đã bán vào sản phẩm
        sanPhams = sanPhams.map(sp => ({
            ...sp.toObject(),
            soLuongBan: spMap[sp._id.toString()] || 0
        }));
        // Sắp xếp và lấy top
        sanPhams.sort((a, b) => b.soLuongBan - a.soLuongBan);
        res.json(sanPhams.slice(0, Number(limit)));
    } catch (error) {
        res.status(500).json({ message: "Lỗi server" });
    }
};
const BaoCao = require("../models/BaoCao")

// Lấy danh sách báo cáo
exports.getBaoCao = async (req, res) => {
    try {

        const baoCao = await BaoCao.find()
            .populate("MaQTV")

        res.json(baoCao)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Lấy chi tiết báo cáo
exports.getChiTietBaoCao = async (req, res) => {
    try {

        const baoCao = await BaoCao.findById(req.params.id)
            .populate("MaQTV")

        if (!baoCao) {
            return res.status(404).json({ message: "Không tìm thấy báo cáo" })
        }

        res.json(baoCao)

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}

// Tạo báo cáo
exports.createBaoCao = async (req, res) => {
    try {

        const baoCao = new BaoCao({
            LoaiBaoCao: req.body.LoaiBaoCao,
            NoiDung: req.body.NoiDung,
            MaQTV: req.body.MaQTV
        })

        const baoCaoMoi = await baoCao.save()

        res.status(201).json(baoCaoMoi)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Cập nhật báo cáo
exports.updateBaoCao = async (req, res) => {
    try {

        const baoCao = await BaoCao.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!baoCao) {
            return res.status(404).json({ message: "Không tìm thấy báo cáo" })
        }

        res.json(baoCao)

    } catch (err) {
        res.status(400).json({ message: err.message })
    }
}

// Xóa báo cáo
exports.deleteBaoCao = async (req, res) => {
    try {

        const baoCao = await BaoCao.findByIdAndDelete(req.params.id)

        if (!baoCao) {
            return res.status(404).json({ message: "Không tìm thấy báo cáo" })
        }

        res.json({ message: "Đã xóa báo cáo thành công" })

    } catch (err) {
        res.status(500).json({ message: err.message })
    }
}
// thống kê doanh thu
exports.thongKeDoanhThu = async (req,res)=>{
    try{

        const donHangs = await DonHang.find({
            TrangThai:"DaGiao"
        })

        let doanhThu = 0

        donHangs.forEach(d=>{
            doanhThu += d.TongTien
        })

        res.json({
            tongDon:donHangs.length,
            doanhThu
        })

    }catch(error){
        res.status(500).json({message:"Lỗi server"})
    }
}