"use client";

import Image from "next/image";
import { useState } from "react";

export default function RegisterPage() {
  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirm, setConfirm] = useState("");

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();

    if (!username || !email || !password || !confirm) {
      alert("Semua field wajib diisi!");
      return;
    }

    if (password !== confirm) {
      alert("Password tidak sama!");
      return;
    }

    alert("Register berhasil! Silakan login.");
    // nanti bisa redirect ke /login
  };

  return (
    <main className="login-container">
      {/* Background */}
      <Image
        src="/images/login-game.jpg"
        alt="Register Background"
        fill
        priority
        className="login-bg"
      />

      {/* Register Card */}
      <form className="login-card" onSubmit={handleRegister}>
        <h1>Register Akun</h1>
        <p>Buat akun game kamu</p>

        <input
          type="text"
          placeholder="Username Game"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="password"
          placeholder="Konfirmasi Password"
          value={confirm}
          onChange={(e) => setConfirm(e.target.value)}
        />

        <button type="submit">Daftar</button>

        <p style={{ marginTop: "1rem", textAlign: "center" }}>
          Sudah punya akun?{" "}
          <a href="/login" style={{ color: "#00ffff" }}>
            Login
          </a>
        </p>
      </form>
    </main>
  );
}
