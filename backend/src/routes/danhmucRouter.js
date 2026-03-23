const express = require("express")
const router = express.Router()
const danhMucController = require("../controllers/danhMucController")
router.get("/",danhMucController.getAllDanhMuc)
router.get("/:id",danhMucController.getDanhMucById)
router.post("/",danhMucController.createDanhMuc)
router.put("/:id",danhMucController.updateDanhMuc)
router.delete("/:id",danhMucController.deleteDanhMuc)

module.exports = router