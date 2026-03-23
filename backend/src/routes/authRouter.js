const express = require("express")
const router = express.Router()
const { verifyToken } = require("../middleware/authMiddleware")
const authController = require("../controllers/authController");
router.post("/register",authController.dangki)

router.post("/login",authController.dangnhap)
router.get("/me",verifyToken,authController.getProfile)
router.put("/change-password",verifyToken,authController.doimatkhau)

module.exports = router