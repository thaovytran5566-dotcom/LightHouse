const API_URL = "http://localhost:3000/api/auth";

let initializationPromise = null;

// Kiểm tra người dùng hiện tại
async function getCurrentUser() {
    const response = await fetch(`${API_URL}/me`, {
        method: "GET",
        credentials: "include"
    });

    const data = await response.json();

    if (response.status === 401) {

        // Chỉ tạo người dùng mới khi chưa có cookie
        if (data.code === "NO_SESSION") {
            return null;
        }

        // Không tự động tạo tài khoản thay thế
        throw new Error(
            "Phiên của bạn không còn hợp lệ. " +
            "Không thể truy cập hòn đảo lúc này."
        );
    }

    if (!response.ok) {
        throw new Error("Không thể xác thực người dùng");
    }

    return data.data.user;
}

// Tạo người dùng ẩn danh
async function createAnonymousUser() {
    const response = await fetch(`${API_URL}/anonymous`, {
        method: "POST",
        credentials: "include"
    });

    if (!response.ok) {
        throw new Error("Không thể tạo người dùng ẩn danh");
    }

    const data = await response.json();

    return data.data.user;
}

// Khởi tạo phiên làm việc
async function initializeUser() {
    const user = await getCurrentUser();

    if (user) {
        return user;
    }

    return await createAnonymousUser();
}

// Hạn chế gọi khởi tạo đồng thời
export function initializeAuth() {
    if (!initializationPromise) {
        initializationPromise = initializeUser()
            .finally(() => {
                initializationPromise = null;
            });
    }

    return initializationPromise;
}

export {
    getCurrentUser,
    createAnonymousUser
};