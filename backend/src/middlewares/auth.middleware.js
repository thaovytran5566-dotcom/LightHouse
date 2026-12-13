const authRepository = require(
    "../modules/auth/auth.repository"
);

const { hashToken } = require("../utils/token");

async function authenticate(req, res, next) {
    try {
        const token = req.cookies?.lighthouse_session;

        // Người dùng chưa có cookie
        if (token === undefined) {
            return res.status(401).json({
                success: false,
                code: "NO_SESSION",
                message: "Authentication required"
            });
        }

        // Cookie sai định dạng
        if (
            typeof token !== "string" ||
            !/^[a-f0-9]{64}$/.test(token)
        ) {
            return res.status(401).json({
                success: false,
                code: "INVALID_SESSION",
                message: "Invalid session"
            });
        }

        const tokenHash = hashToken(token);

        const user = await authRepository
            .findUserBySessionToken(tokenHash);

        // Phiên không tồn tại, hết hạn,
        // bị thu hồi hoặc tài khoản không hoạt động
        if (!user) {
            return res.status(401).json({
                success: false,
                code: "INVALID_SESSION",
                message: "Invalid or expired session"
            });
        }

        req.user = user;

        next();

    } catch (error) {
        console.error("Authentication error:", error.code);

        return res.status(500).json({
            success: false,
            code: "SERVER_ERROR",
            message: "Authentication failed"
        });
    }
}

module.exports = authenticate;