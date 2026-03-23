const SanPham = require("../models/SanPham")

// Lấy danh sách sản phẩm + phân trang + tìm kiếm + lọc
exports.getAllSanPham = async (req, res) => {
  try {

    const { search, brand, sort, page = 1, limit = 9 } = req.query

    let filter = {}

    // filter brand
    if (brand) {
      filter.MaThuongHieu = brand
    }

    // search
    if (search) {
      filter.TenSP = { $regex: search, $options: "i" }
    }

    let query = SanPham.find(filter).populate("MaThuongHieu")

    // sort price
    if (sort === "asc") {
      query = query.sort({ GiaBan: 1 })
    } else if (sort === "desc") {
      query = query.sort({ GiaBan: -1 })
    }

    const skip = (page - 1) * limit

    const products = await query.skip(skip).limit(Number(limit))

    const total = await SanPham.countDocuments(filter)

    res.json({
      data: products,
      total,
      page: Number(page),
      totalPages: Math.ceil(total / limit)
    })

  } catch (error) {
    res.status(500).json({ message: error.message })
  }
}
// Lấy chi tiết sản phẩm
exports.getSanPhamById = async (req, res) => {

    try {

        const sanPham = await SanPham.findById(req.params.id)
            .populate("MaDanhMuc")
            .populate("MaThuongHieu")

        if (!sanPham) {

            return res.status(404).json({
                message: "Không tìm thấy sản phẩm"
            })

        }

        res.json(sanPham)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}

// Admin thêm sản phẩm
exports.createSanPham = async (req, res) => {

    try {

        const sanPham = new SanPham(req.body)

        await sanPham.save()

        res.status(201).json(sanPham)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}

// Admin cập nhật sản phẩm
exports.updateSanPham = async (req, res) => {

    try {

        const sanPham = await SanPham.findByIdAndUpdate(
            req.params.id,
            req.body,
            { new: true }
        )

        if (!sanPham) {

            return res.status(404).json({
                message: "Không tìm thấy sản phẩm"
            })

        }

        res.json(sanPham)

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}

// Admin xóa sản phẩm
exports.deleteSanPham = async (req, res) => {

    try {

        const sanPham = await SanPham.findByIdAndDelete(req.params.id)

        if (!sanPham) {

            return res.status(404).json({
                message: "Không tìm thấy sản phẩm"
            })

        }

        res.json({
            message: "Đã xóa sản phẩm"
        })

    } catch (error) {

        res.status(500).json({
            message: "Lỗi server"
        })

    }

}