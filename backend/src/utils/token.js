const crypto = require("node:crypto");

// Tạo token ngẫu nhiên
function generateToken() {
    return crypto.randomBytes(32).toString("hex");
}

// Băm token bằng SHA-256
function hashToken(token) {
    return crypto
        .createHash("sha256")
        .update(token)
        .digest("hex");
}

module.exports = {
    generateToken,
    hashToken
};