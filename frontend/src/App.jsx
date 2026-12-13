import { useEffect, useState } from "react";
import { initializeAuth } from "./services/auth.service";

function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    initializeAuth()
      .then((data) => {
        if (active) {
          setUser(data);
        }
      })
      .catch((error) => {
        if (active) {
          setError(error.message);
        }
      })
      .finally(() => {
        if (active) {
          setLoading(false);
        }
      });

    return () => {
      active = false;
    };
  }, []);

  if (loading) {
    return <h2>Đang tìm hòn đảo của bạn...</h2>;
  }

  if (error) {
    return <h2>{error}</h2>;
  }

  return (
    <div>
      <h1>🌱 Lighthouse</h1>

      <h2>Chào mừng bạn trở về!</h2>

      <p>Mã người dùng: {user.id}</p>

      <p>
        Loại tài khoản:{" "}
        {user.is_anonymous ? "Ẩn danh" : "Đã liên kết"}
      </p>

      <p>🏝️ Hòn đảo của bạn đang chờ đợi.</p>

      <p>🌳 Hành trình cảm xúc bắt đầu từ đây.</p>
    </div>
  );
}

export default App;