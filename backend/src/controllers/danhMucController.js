const DanhMuc = require("../models/DanhMuc")
// các chức năng lấy tất cả các danh mục
// lấy chi tiết danh mục
// tạo danh mục (admin)
// sửa danh mục
// xóa danh mục
exports.getAllDanhMuc = async (req,res)=>{
    try{

        const categories = await DanhMuc.find()

        res.json(categories)

    }catch(error){
        res.status(500).json(error)
    }
}


// lấy chi tiết danh mục
exports.getDanhMucById = async (req,res)=>{
    try{

        const category = await DanhMuc.findById(req.params.id)

        if(!category){
            return res.status(404).json({message:"Không tìm thấy danh mục"})
        }

        res.json(category)

    }catch(error){
        res.status(500).json(error)
    }
}


// tạo danh mục
exports.createDanhMuc = async (req,res)=>{
    try{

        const {TenDanhMuc} = req.body

        const category = await DanhMuc.create({
            TenDanhMuc
        })

        res.json(category)

    }catch(error){
        res.status(500).json(error)
    }
}


// cập nhật danh mục
exports.updateDanhMuc = async (req,res)=>{
    try{

        const category = await DanhMuc.findByIdAndUpdate(
            req.params.id,
            req.body,
            {new:true}
        )

        res.json(category)

    }catch(error){
        res.status(500).json(error)
    }
}


// xóa danh mục
exports.deleteDanhMuc = async (req,res)=>{
    try{

        await DanhMuc.findByIdAndDelete(req.params.id)

        res.json({
            message:"Xóa danh mục thành công"
        })

    }catch(error){
        res.status(500).json(error)
    }
}