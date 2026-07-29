import React, { useState } from "react";
import { Routes, Route } from "react-router-dom";
import Login from "./pages/Login.jsx";
import Journal from "./pages/Journal.jsx";
import About from "./pages/About.jsx";
import Books from "./pages/Books.jsx";
import Articles from "./pages/Articles.jsx";

function getStoredUser() {
  try {
    const raw = localStorage.getItem("user");
    return raw ? JSON.parse(raw) : null;
  } catch (err) {
    return null;
  }
}

export default function App() {
  const [currentUser, setCurrentUser] = useState(getStoredUser());

  function handleLogin(user) {
    localStorage.setItem("user", JSON.stringify(user));
    setCurrentUser(user);
  }

  function handleLogout() {
    localStorage.removeItem("user");
    setCurrentUser(null);
  }

  return (
    <Routes>
      <Route path="/login" element={<Login currentUser={currentUser} onLogin={handleLogin} />} />
      <Route path="/" element={<Journal currentUser={currentUser} onLogout={handleLogout} />} />
      <Route path="/about" element={<About currentUser={currentUser} onLogout={handleLogout} />} />
      <Route path="/books" element={<Books currentUser={currentUser} onLogout={handleLogout} />} />
      <Route path="/articles" element={<Articles currentUser={currentUser} onLogout={handleLogout} />} />
    </Routes>
  );
}
