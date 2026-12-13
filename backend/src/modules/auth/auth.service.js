const authRepository = require("./auth.repository");

const {
    generateToken,
    hashToken
} = require("../../utils/token");

// Thời hạn phiên xác thực: 365 ngày
const SESSION_DURATION = 365 * 24 * 60 * 60 * 1000;

// Khởi tạo người dùng ẩn danh
async function createAnonymousUser() {

    // Tạo token bí mật
    const token = generateToken();

    // Băm token trước khi lưu vào Database
    const tokenHash = hashToken(token);

    // Tính thời gian hết hạn
    const expiresAt = new Date(
        Date.now() + SESSION_DURATION
    );

    // Tạo người dùng và session
    const user = await authRepository
        .createAnonymousUserWithSession(
            tokenHash,
            expiresAt
        );

    // Trả kết quả cho Controller
    return {
        user,
        token,
        expiresAt
    };
}

module.exports = {
    createAnonymousUser
};