// Xử lý callback từ VNPay
exports.vnpayReturn = async (req, res) => {
    const querystring = require('qs');
    const crypto = require('crypto');
    const vnp_HashSecret = process.env.VNP_HASHSECRET;
    let vnp_Params = req.query;
    let secureHash = vnp_Params['vnp_SecureHash'];
    delete vnp_Params['vnp_SecureHash'];
    delete vnp_Params['vnp_SecureHashType'];
    vnp_Params = Object.keys(vnp_Params).sort().reduce((r, k) => (r[k] = vnp_Params[k], r), {});
    const signData = querystring.stringify(vnp_Params, { encode: false });
    const hmac = crypto.createHmac('sha512', vnp_HashSecret);
    const signed = hmac.update(Buffer.from(signData, 'utf-8')).digest('hex');
    if (secureHash === signed) {
        // Thành công, có thể cập nhật trạng thái đơn hàng ở đây nếu lưu tạm orderId
        // vnp_Params['vnp_TxnRef'] là mã đơn hàng, vnp_Params['vnp_ResponseCode'] === '00' là thành công
        if (vnp_Params['vnp_ResponseCode'] === '00') {
            // TODO: cập nhật trạng thái đơn hàng thực tế nếu cần
            return res.send('<h2 style="color:green">Thanh toán thành công! Cảm ơn bạn đã mua hàng.</h2>');
        } else {
            return res.send('<h2 style="color:red">Thanh toán thất bại hoặc bị hủy.</h2>');
        }
    } else {
        return res.send('<h2 style="color:red">Sai chữ ký xác thực!</h2>');
    }
};
const { createVNPayUrl } = require("../utils/vnpay");
// API tạo link thanh toán VNPay
exports.thanhToanVNPay = async (req, res) => {
    try {
        const { MaKH, items, MaGH } = req.body;
        // Đảm bảo tổng tiền là số nguyên VND (chưa nhân 100)
        let tongTien = 0;
        items.forEach(item => {
            tongTien += Math.round(Number(item.SoLuong) * Number(item.DonGia));
        });
        // Tạo mã đơn hàng tạm thời (có thể dùng ObjectId hoặc random)
        const orderId = Date.now().toString();
        const orderInfo = `Thanh toan don hang ${orderId}`;
        // Sử dụng IP 127.0.0.1 cố định để VNPay sandbox chấp nhận
        const ipAddr = '127.0.0.1';
        const vnpUrl = createVNPayUrl({
            amount: tongTien,
            orderId,
            orderInfo,
            ipAddr
        });
        // Có thể lưu tạm đơn hàng chờ xác nhận ở đây nếu muốn
        res.json({ vnpUrl });
    } catch (error) {
        console.error('[VNPay] Lỗi tạo link:', error);
        res.status(500).json({ message: "Lỗi tạo link VNPay", error: error.message });
    }
};
const DonHang = require("../models/DonHang")
const ChiTietDonHang = require("../models/ChiTietDonHang")
// Lấy tất cả đơn hàng (Admin)
exports.getAllDonHang = async (req, res) => {
    try {

        const donHangs = await DonHang.find()
            .populate("MaKH")

        res.json(donHangs)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}


// Lấy chi tiết đơn hàng
exports.getChiTietDonHang = async (req, res) => {
    try {

        const donHang = await DonHang.findById(req.params.id)
            .populate("MaKH")

        if (!donHang) {
            return res.status(404).json({
                message: "Không tìm thấy đơn hàng"
            })
        }

        res.json(donHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}


// Lấy đơn hàng theo khách hàng
exports.getDonHangTheoKhachHang = async (req, res) => {
    try {


        const donHangs = await DonHang.find({
            MaKH: req.params.MaKH
        }).populate("MaKH");

        res.json(donHangs)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}


// Tạo đơn hàng
exports.createDonHang = async (req, res) => {
    try {

        const { MaKH, TongTien, PhuongThucThanhToan } = req.body

        const donHang = new DonHang({
            MaKH,
            TongTien,
            PhuongThucThanhToan
        })

        await donHang.save()

        res.status(201).json(donHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}


// Cập nhật trạng thái đơn hàng (Admin)
exports.updateTrangThaiDonHang = async (req, res) => {
    try {

        const donHang = await DonHang.findById(req.params.id)

        if (!donHang) {
            return res.status(404).json({
                message: "Không tìm thấy đơn hàng"
            })
        }

        donHang.TrangThai = req.body.TrangThai

        await donHang.save()

        res.json(donHang)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}


// Hủy đơn hàng (Khách hàng)
exports.huyDonHang = async (req, res) => {
    try {

        const donHang = await DonHang.findById(req.params.id)

        if (!donHang) {
            return res.status(404).json({
                message: "Không tìm thấy đơn hàng"
            })
        }

        donHang.TrangThai = "Huy"

        await donHang.save()

        res.json({
            message: "Đơn hàng đã được hủy",
            donHang
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }
}
// checkout / thanh toán
exports.thanhToan = async (req,res)=>{
    try{
        const {MaKH,items,PhuongThucThanhToan, MaGH} = req.body;
        let tongTien = 0;
        items.forEach((item, idx)=>{
            tongTien += item.SoLuong * item.DonGia;
        });
        // Đảm bảo trạng thái đơn hàng là 'XacNhan' khi tạo mới
        const donHang = await DonHang.create({
            MaKH,
            TongTien: tongTien,
            PhuongThucThanhToan,
            TrangThai: 'XacNhan'
        });
        for(let item of items){
            await ChiTietDonHang.create({
                MaDH:donHang._id,
                MaSP:item.MaSP,
                SoLuong:item.SoLuong,
                DonGia:item.DonGia
            });
        }
        // Xóa các sản phẩm đã đặt khỏi giỏ hàng (không xóa toàn bộ giỏ)
        if (MaGH && items.length > 0) {
            const ChiTietGioHang = require("../models/ChiTietGioHang");
            const maSPArr = items.map(i => i.MaSP);
            const result = await ChiTietGioHang.deleteMany({ MaGH: MaGH, MaSP: { $in: maSPArr } });
        } else {
            console.log("Không nhận được MaGH hoặc items để xóa sản phẩm khỏi giỏ hàng");
        }
        res.status(201).json(donHang);
    }catch(error){
        console.error("Lỗi thanh toán:", error);
        res.status(500).json({message:"Lỗi server", error: error.message, stack: error.stack});
    }
}
// xem lịch sử mua hàng
const mongoose = require("mongoose");
exports.lichSuDonHang = async (req, res) => {
    try {
        const maKH = new mongoose.Types.ObjectId(req.params.MaKH);
        const donHangs = await DonHang.find({
            MaKH: maKH,
            TrangThai: { $in: ["DaGiao", "Huy"] }
        }).populate("MaKH");
        res.json(donHangs);
    } catch (error) {
        console.error("[lichSuDonHang] ERROR:", error);
        res.status(500).json({ message: "Lỗi server", error: error.message, stack: error.stack });
    }
}