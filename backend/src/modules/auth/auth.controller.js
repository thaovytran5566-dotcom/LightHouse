const authService = require("./auth.service");

async function createAnonymousUser(req, res) {
    try {
        const { user, token, expiresAt } =
            await authService.createAnonymousUser();

        // Lưu token vào cookie
        res.cookie("lighthouse_session", token, {
            httpOnly: true,
            secure: process.env.NODE_ENV === "production",
            sameSite: "lax",
            expires: expiresAt,
            path: "/"
        });

        return res.status(201).json({
            success: true,
            message: "Anonymous user created successfully!",
            data: {
                user
            }
        });

    } catch (error) {
        console.error("Create anonymous user error:", error.code);

        return res.status(500).json({
            success: false,
            message: "Unable to create anonymous user"
        });
    }
}
function getMe(req, res) {
    const user = req.user;

    return res.status(200).json({
        success: true,
        message: "User authenticated successfully!",
        data: {
            user: {
                id: user.id,
                is_anonymous: Boolean(user.is_anonymous),
                role: user.role,
                status: user.status
            }
        }
    });
}
module.exports = {
    createAnonymousUser,
    getMe
};