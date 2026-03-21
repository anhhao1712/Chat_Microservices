import { useState } from "react";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    // Sử dụng biến môi trường lấy từ file .env
    const res = await fetch(`${import.meta.env.VITE_API_URL}:3001/auth/login`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        username,
        password
      })
    });

    const data = await res.json();

    if (res.ok) {
      // lưu username
      localStorage.setItem("username", data.username);

      // chuyển sang trang chat
      window.location.href = "/chat";
    } else {
      alert(data.message);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <br /><br />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <br /><br />

      <button onClick={handleLogin}>Login</button>

      <p>
        Chưa có tài khoản?{" "}
        <a href="/signin">Đăng ký</a>
      </p>
    </div>
  );
}