const express = require("express");
const router = express.Router();
const { deleteAccount } = require("../controllers/accountDeleteController");

// Xóa tài khoản
router.delete("/delete/:id", deleteAccount);

module.exports = router;
