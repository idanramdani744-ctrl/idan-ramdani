"use client";

import Image from "next/image";
import { useState } from "react";

export default function LoginPage() {
  const [userId, setUserId] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();

    if (!userId || !password) {
      alert("User ID dan Password wajib diisi!");
      return;
    }

    alert(`Login berhasil!\nUser ID: ${userId}`);
    // nanti bisa diarahkan ke market
    // router.push("/market")
  };

  return (
    <main className="login-container">
      {/* Background Image */}
      <Image
        src="/images/login-game.jpg"
        alt="Game Background"
        fill
        priority
        className="login-bg"
      />

      {/* Login Card */}
      <form className="login-card" onSubmit={handleLogin}>
        <h1>Login Game</h1>
        <p>Masukkan ID untuk melanjutkan</p>

        <input
          type="text"
          placeholder="User ID / Email"
          value={userId}
          onChange={(e) => setUserId(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <button type="submit">Login</button>
      </form>
    </main>
  );
}
<p style={{ marginTop: "1rem", textAlign: "center" }}>
  Belum punya akun?{" "}
  <a href="/register" style={{ color: "#00ffff" }}>
    Daftar
  </a>
</p>
