function validateRegister(req, res, next) {
    const {
        email,
        password,
        confirmPassword
    } = req.body || {};

    // Kiểm tra email
    if (typeof email !== "string" || !email.trim()) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập email"
        });
    }

    // Chuẩn hóa email
    const normalizedEmail = email.trim().toLowerCase();

    // Kiểm tra định dạng email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (
        normalizedEmail.length > 254 ||
        !emailRegex.test(normalizedEmail)
    ) {
        return res.status(400).json({
            success: false,
            message: "Email không hợp lệ"
        });
    }

    // Kiểm tra mật khẩu
    if (typeof password !== "string" || !password) {
        return res.status(400).json({
            success: false,
            message: "Vui lòng nhập mật khẩu"
        });
    }

    // Kiểm tra độ dài mật khẩu
    if (password.length < 15 || password.length > 128) {
        return res.status(400).json({
            success: false,
            message: "Mật khẩu phải có từ 15 đến 128 ký tự"
        });
    }

    // Kiểm tra xác nhận mật khẩu
    if (password !== confirmPassword) {
        return res.status(400).json({
            success: false,
            message: "Mật khẩu xác nhận không khớp"
        });
    }

    // Lưu dữ liệu đã kiểm tra
    req.validatedBody = {
        email: normalizedEmail,
        password
    };

    next();
}

module.exports = {
    validateRegister
};