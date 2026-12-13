const pool = require("../../config/database");

// Tạo người dùng ẩn danh và phiên xác thực
async function createAnonymousUserWithSession(tokenHash, expiresAt) {
    const connection = await pool.getConnection();

    try {
        await connection.beginTransaction();

        // Tạo người dùng ẩn danh
        const [result] = await connection.execute(
            `INSERT INTO users (is_anonymous)
             VALUES (1)`
        );

        const userId = result.insertId;

        // Tạo phiên xác thực
        await connection.execute(
            `INSERT INTO sessions
                (user_id, token_hash, expires_at)
             VALUES (?, ?, ?)`,
            [userId, tokenHash, expiresAt]
        );

        await connection.commit();

        return {
            id: userId,
            is_anonymous: true
        };

    } catch (error) {
        await connection.rollback();
        throw error;

    } finally {
        connection.release();
    }
}
async function findUserBySessionToken(tokenHash) {
    const [rows] = await pool.execute(
        `SELECT
            users.id,
            users.is_anonymous,
            users.role,
            users.status,
            sessions.id AS session_id
         FROM sessions
         INNER JOIN users
            ON sessions.user_id = users.id
         WHERE sessions.token_hash = ?
            AND sessions.expires_at > CURRENT_TIMESTAMP
            AND sessions.revoked_at IS NULL
            AND users.status = 'active'
         LIMIT 1`,
        [tokenHash]
    );

    return rows[0] || null;
}
module.exports = {
    createAnonymousUserWithSession,
    findUserBySessionToken
};