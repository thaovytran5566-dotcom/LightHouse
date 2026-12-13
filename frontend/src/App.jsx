import { useEffect, useState } from "react";

function App() {
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState("loading");

  useEffect(() => {
    fetch("http://localhost:3000/api/health")
      .then((response) => {
        if (!response.ok) {
          throw new Error("API request failed");
        }

        return response.json();
      })
      .then((data) => {
        setMessage(data.message);
        setStatus("success");
      })
      .catch(() => {
        setMessage("Không thể kết nối với Backend");
        setStatus("error");
      });
  }, []);

  return (
    <div>
      <h1>🌱 Lighthouse</h1>

      <p>Dự án Fullstack đầu tiên của tôi</p>

      <h2>Trạng thái hệ thống</h2>

      <p>Frontend: Hoạt động</p>

      <p>
        Backend:{" "}
        {status === "loading"
          ? "Đang kết nối..."
          : status === "success"
            ? "Hoạt động"
            : "Mất kết nối"}
      </p>

      <p>{message}</p>
    </div>
  );
}

export default App;