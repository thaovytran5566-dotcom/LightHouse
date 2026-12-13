const express = require("express");
const authController = require("./auth.controller");
const authenticate = require("../../middlewares/auth.middleware");

const router = express.Router();

// Tạo người dùng ẩn danh
router.post(
    "/anonymous",
    authController.createAnonymousUser
);

// Nhận diện người dùng hiện tại
router.get(
    "/me",
    authenticate,
    authController.getMe
);

module.exports = router;