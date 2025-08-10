import React, { useState } from "react";
import "../styles/Register.css"

export default function Register({ switchToLogin }) {
  const [username, setusername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    if (!username || !password) return alert("Enter both the fields");
    try {
      const res = await fetch("http://localhost:5000/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok) {
        alert(data.message);
        switchToLogin();
      } else {
        alert(data.message);
      }
    } catch (err) {
      console.error(err);
      alert("Server error");
    }
  };

  return (
    <div className="register-container">
      <div className="register-card">
        <h2>📝 Register</h2>
        <input
          type="text"
          placeholder="Username"
          value={username}
          onChange={(e) => setusername(e.target.value)}
        />
        <input
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        <button onClick={handleRegister}>Register</button>
        <p className="switch-text" onClick={switchToLogin}>
          Already have an account? <span>Login here</span>
        </p>
      </div>
    </div>
  );
}
