const express = require("express");
const router = express.Router();
const thuongHieuController = require("../controllers/thuongHieuController")
router.get("/", thuongHieuController.getAllThuongHieu);
router.get("/:id", thuongHieuController.getThuongHieuById);
router.post("/", thuongHieuController.createThuongHieu);
router.put("/:id", thuongHieuController.updateThuongHieu);
router.delete("/:id", thuongHieuController.deleteThuongHieu);
module.exports = router;