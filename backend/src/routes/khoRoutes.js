const express = require("express")
const router = express.Router()

const khoController = require("../controllers/khoController")

router.get("/", khoController.getKho)
router.get("/:id", khoController.getChiTietKho)
router.post("/", khoController.createKho)
router.put("/:id", khoController.updateKho)
router.delete("/:id", khoController.deleteKho)

module.exports = router