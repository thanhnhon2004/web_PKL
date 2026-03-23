const express = require("express");
const router = express.Router();
const accountController = require("../controllers/accountController");


const { deleteAccount } = require("../controllers/accountDeleteController");

// Lấy tất cả tài khoản (admin + khách hàng)
router.get("/all", accountController.getAllAccounts);

// Xóa tài khoản (đặt trước các route động nếu có)
router.delete("/delete/:id", deleteAccount);

// Cập nhật tài khoản
router.put("/update/:id", accountController.updateAccount);

module.exports = router;
