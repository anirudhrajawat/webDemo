import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { login } from "../api.js";

export default function Login({ currentUser, onLogin }) {
  const navigate = useNavigate();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");

  useEffect(() => {
    if (currentUser) {
      navigate("/");
    }
  }, [currentUser, navigate]);

  function handleLogin() {
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (trimmedName === "" || trimmedEmail === "") {
      alert("Please enter your name and email.");
      return;
    }

    login(trimmedName, trimmedEmail)
      .then((data) => {
        if (data.success) {
          onLogin({ name: data.name, email: data.email });
          navigate("/");
        } else {
          alert(data.message || "Login failed.");
        }
      })
      .catch((err) => {
        console.error("login request failed:", err);
        alert("Something went wrong contacting the server.");
      });
  }

  return (
    <>
      <header className="site-header">
        <div className="logo">
          <span className="logo-mark">◡</span>
          <span className="logo-text">Mindful</span>
        </div>
      </header>

      <main>
        <section className="hero">
          <h1>Welcome to Mindful</h1>
          <p className="hero-sub">Log in with your name and email to start journaling.</p>
        </section>

        <section className="checkin-card" id="login-form">
          <h2>Log in</h2>

          <label className="field-label" htmlFor="name-input">
            Your name
          </label>
          <input
            type="text"
            id="name-input"
            placeholder="e.g. Name"
            style={{ width: "100%", padding: 12, marginBottom: 16, border: "1px solid #E4E0D8", borderRadius: 8 }}
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <label className="field-label" htmlFor="email-input">
            Your email
          </label>
          <input
            type="email"
            id="email-input"
            placeholder="e.g. abcde@example.com"
            style={{ width: "100%", padding: 12, marginBottom: 16, border: "1px solid #E4E0D8", borderRadius: 8 }}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button className="save-btn" id="login-btn" onClick={handleLogin}>
            Log in
          </button>
        </section>
      </main>

      <footer className="site-footer">
        <p></p>
      </footer>
    </>
  );
}
