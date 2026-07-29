import React from "react";
import { Link, useNavigate } from "react-router-dom";

// Mirrors the header markup from the original static pages.
// `showUser` controls whether the logged-in user's name + logout link show
// (project_MH.html had these, login.html and about.html did not).
export default function Navbar({ showUser, currentUser, onLogout }) {
  const navigate = useNavigate();

  function handleLogout(e) {
    e.preventDefault();
    onLogout();
    navigate("/login");
  }

  return (
    <header className="site-header">
      <div className="logo">
        <span className="logo-mark">◡</span>
        <span className="logo-text">Mindful</span>
      </div>
      <nav className="site-nav">
        <Link to="/#checkin">Check in</Link>
        <Link to="/#history">History</Link>
        <Link to="/#directory">Nearby Psychiatrists</Link>
        <Link to="/books">Peaceful Reads</Link>
        <Link to="/articles">Articles</Link>
        <Link to="/about">About</Link>
        {showUser && (
          <>
            <span style={{ marginLeft: 32, color: "#5F7A67", fontWeight: "bold" }}>
              {currentUser ? currentUser.name : ""}
            </span>
            <a href="#" style={{ marginLeft: 12 }} onClick={handleLogout}>
              Log out
            </a>
          </>
        )}
      </nav>
    </header>
  );
}
