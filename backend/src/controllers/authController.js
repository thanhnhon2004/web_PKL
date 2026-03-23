// Node.js + Express + MongoDB + Mongoose nên auth thường dùng:
// bcrypt → mã hóa mật khẩu
// jsonwebtoken (JWT) → tạo token đăng nhập
//  npm install bcryptjs jsonwebtoken cài đặt các thư viện 
//  các hàm trong authController gồm đăng nhập/đăng kí, getProfile,DoiMK
/*
POST /api/auth/dangki
POST /api/auth/dangnhap
GET  /api/auth/getProfile
PUT  /api/auth/doimatkhau
*/
const TaiKhoan = require("../models/TaiKhoan")
const KhachHang = require("../models/KhachHang")
const bcrypt = require("bcryptjs")
const jwt = require("jsonwebtoken")
// Đăng ký + gửi OTP
exports.dangki = async (req, res) => {
    try {
        const { email, password, hoTen, soDienThoai, diaChi } = req.body;
        const existingUser = await TaiKhoan.findOne({ Email: email });
        if (existingUser) {
            return res.status(400).json({ message: "Email đã tồn tại" });
        }
        const hashedPassword = await bcrypt.hash(password, 10);
        const taiKhoan = await TaiKhoan.create({
            Email: email,
            MatKhauHash: hashedPassword,
            LoaiTK: "KhachHang",
            TrangThai: "HoatDong" // Tài khoản tự động kích hoạt
        });
        await KhachHang.create({
            MaTK: taiKhoan._id,
            HoTen: hoTen,
            SoDienThoai: soDienThoai,
            DiaChi: diaChi
        });
        res.json({ message: "Đăng ký thành công. Bạn có thể đăng nhập ngay!" });
    } catch (error) {
        res.status(500).json({ message: "Lỗi đăng ký" });
    }
};


// đăng nhập
exports.dangnhap = async (req,res)=>{
    try{
        const {email,password} = req.body
        const user = await TaiKhoan.findOne({Email:email})
        if(!user){
            return res.status(400).json({message:"Email không tồn tại"})
        }
        const isMatch = await bcrypt.compare(password,user.MatKhauHash)
        if(!isMatch){
            return res.status(400).json({message:"Sai mật khẩu"})
        }

        const token = jwt.sign( 
            {id:user._id,role:user.LoaiTK},
            process.env.JWT_SECRET,
            {expiresIn:"7d"}
        )
        res.json({
            message:"Đăng nhập thành công",
            token
        })
    }catch(error){
        res.status(500).json(error)
    }
}
// lấy thông tin người dùng
exports.getProfile = async (req,res)=>{
    try{

        const user = await TaiKhoan.findById(req.user.id)

        res.json(user)

    }catch(error){
        res.status(500).json(error)
    }
}
// đổi mật khẩu
exports.doimatkhau = async (req,res)=>{
    try{

        const {oldPassword,newPassword} = req.body

        const user = await TaiKhoan.findById(req.user.id)

        const isMatch = await bcrypt.compare(oldPassword,user.MatKhauHash)

        if(!isMatch){
            return res.status(400).json({message:"Mật khẩu cũ sai"})
        }

        const hashedPassword = await bcrypt.hash(newPassword,10)

        user.MatKhauHash = hashedPassword

        await user.save()

        res.json({message:"Đổi mật khẩu thành công"})

    }catch(error){
        res.status(500).json(error)
    }
}