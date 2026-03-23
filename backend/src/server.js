require('dotenv').config();
const express = require("express")
const cors = require("cors")
const connectDB = require("./config/db")
const sanphamRouters = require("./routes/sanphamRouter");
const authRoutes = require("./routes/authRouter")
const danhmucRoutes = require("./routes/danhmucRouter")
const thuonghieuRoutes =require ("./routes/thuonghieuRouter")
const donHangRoutes = require("./routes/donhangRouter")
const chiTietDonHangRoutes = require("./routes/chiTietDonHangRoutes")
const danhGiaRoutes = require("./routes/danhGiaRoutes")
const khachHangRoutes = require("./routes/khachHangRoutes")
const adminRoutes = require("./routes/adminRoutes")
const khoRoutes = require("./routes/khoRoutes")
const nhapXuatKhoRoutes = require("./routes/nhapXuatKhoRoutes")
const baoCaoRoutes = require("./routes/baoCaoRoutes")
const gioHangRoutes = require("./routes/gioHangRoutes")
const accountCreateRouter = require("./routes/accountCreateRouter");
const accountRoutes = require("./routes/accountRoutes");
// Nạp (load) các biến môi trường từ file .env vào chương trình Node.js.
connectDB()
// là hàm dùng để kết nối backend Node.js với database MongoDB.
// connectDB() không phải lệnh có sẵn của Node.js, mà là hàm tự viết ở file config/db.js
const app = express()
// Tạo một ứng dụng web server bằng framework Express.
app.use(cors())
// Cho phép các website hoặc ứng dụng khác gọi API của server backend. cho phép CORS
app.use(express.json())
// Cho phép server đọc dữ liệu JSON được gửi từ client (frontend, Postman, form, API request)
app.get("/", (req,res)=>{
    res.send("Backend running...")
})
// Tạo một API GET cho đường dẫn / và trả về nội dung "Backend running..."
/* phân tích kỹ hơn xíu: app: server express get là phương thức 
/ là đường dẫn router
rep là là request từ clien res là response trả về
*/
const PORT = process.env.PORT || 5000
// lấy giá trị từ biến port trong file .env
app.listen(PORT,()=>{
    console.log("Server running on port " + PORT)
})
app.use("/api", sanphamRouters);
app.use("/api/auth",authRoutes);
app.use("/api/danhmuc",danhmucRoutes)
app.use("/api/thuonghieu",thuonghieuRoutes)
app.use("/api/don-hang", donHangRoutes)
app.use("/api/chitietdonhang", chiTietDonHangRoutes)
app.use("/api/danhgia", danhGiaRoutes)
app.use("/api/khachhang", khachHangRoutes)
app.use("/api/admin", adminRoutes)
app.use("/api/kho", khoRoutes)
app.use("/api/nhap-xuat-kho", nhapXuatKhoRoutes)
app.use("/api/bao-cao", baoCaoRoutes)
app.use("/api/giohang", gioHangRoutes)
app.use("/api/account", accountCreateRouter);
app.use("/api/accounts", accountRoutes);