const mongoose = require("mongoose")

const ThuongHieu = require("../models/ThuongHieu")
const DanhMuc = require("../models/DanhMuc")
const SanPham = require("../models/SanPham")

mongoose.connect("mongodb://127.0.0.1:27017/tenor")

const seedData = async () => {

  try {

    console.log("Cleaning database...")

    await SanPham.deleteMany({})
    await ThuongHieu.deleteMany({})
    await DanhMuc.deleteMany({})

    console.log("Database cleaned")

    // Seed thương hiệu mô tô
    const brands = await ThuongHieu.insertMany([
      { TenThuongHieu: "Yamaha" },
      { TenThuongHieu: "Honda" },
      { TenThuongHieu: "Kawasaki" },
      { TenThuongHieu: "Ducati" },
      { TenThuongHieu: "BMW" }
    ])

    // Seed danh mục mô tô
    const categories = await DanhMuc.insertMany([
      { TenDanhMuc: "Sport Bike" },
      { TenDanhMuc: "Naked Bike" },
      { TenDanhMuc: "Adventure" },
      { TenDanhMuc: "Cruiser" }
    ])

    console.log("Seed brands & categories success")

    // Seed sản phẩm mô tô
    await SanPham.insertMany([

      {
        TenSP: "Yamaha R1",
        MaThuongHieu: brands[0]._id,
        MaDanhMuc: categories[0]._id,
        GiaBan: 650000000,
        SoLuongTon: 5,
        MoTa: "Superbike Yamaha R1 1000cc",
        HinhAnhURL: "yamaha-r1.jpg"
      },

      {
        TenSP: "Yamaha MT-07",
        MaThuongHieu: brands[0]._id,
        MaDanhMuc: categories[1]._id,
        GiaBan: 300000000,
        SoLuongTon: 8,
        MoTa: "Naked bike Yamaha MT07",
        HinhAnhURL: "mt07.jpg"
      },

      {
        TenSP: "Honda CBR1000RR",
        MaThuongHieu: brands[1]._id,
        MaDanhMuc: categories[0]._id,
        GiaBan: 700000000,
        SoLuongTon: 4,
        MoTa: "Superbike Honda Fireblade",
        HinhAnhURL: "cbr1000rr.jpg"
      },

      {
        TenSP: "Honda CB650R",
        MaThuongHieu: brands[1]._id,
        MaDanhMuc: categories[1]._id,
        GiaBan: 280000000,
        SoLuongTon: 7,
        MoTa: "Naked bike Honda CB650R",
        HinhAnhURL: "cb650r.jpg"
      },

      {
        TenSP: "Kawasaki Ninja ZX10R",
        MaThuongHieu: brands[2]._id,
        MaDanhMuc: categories[0]._id,
        GiaBan: 720000000,
        SoLuongTon: 3,
        MoTa: "Superbike Ninja ZX10R",
        HinhAnhURL: "zx10r.jpg"
      },

      {
        TenSP: "Kawasaki Z900",
        MaThuongHieu: brands[2]._id,
        MaDanhMuc: categories[1]._id,
        GiaBan: 350000000,
        SoLuongTon: 6,
        MoTa: "Naked bike Z900",
        HinhAnhURL: "z900.jpg"
      },

      {
        TenSP: "Ducati Panigale V4",
        MaThuongHieu: brands[3]._id,
        MaDanhMuc: categories[0]._id,
        GiaBan: 900000000,
        SoLuongTon: 2,
        MoTa: "Superbike Ducati Panigale",
        HinhAnhURL: "panigale.jpg"
      },

      {
        TenSP: "BMW S1000RR",
        MaThuongHieu: brands[4]._id,
        MaDanhMuc: categories[0]._id,
        GiaBan: 850000000,
        SoLuongTon: 3,
        MoTa: "BMW Superbike S1000RR",
        HinhAnhURL: "s1000rr.jpg"
      }

    ])

    console.log("Seed moto products success")

    process.exit()

  } catch (error) {

    console.error(error)
    process.exit(1)

  }

}

seedData()