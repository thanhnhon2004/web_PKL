const express = require("express")
const router = express.Router()

const nhapXuatKhoController = require("../controllers/nhapXuatKhoController")

router.get("/", nhapXuatKhoController.getNhapXuatKho)
router.get("/:id", nhapXuatKhoController.getChiTietNhapXuat)
router.post("/", nhapXuatKhoController.createNhapXuat)
router.put("/:id", nhapXuatKhoController.updateNhapXuat)
router.delete("/:id", nhapXuatKhoController.deleteNhapXuat)

module.exports = router