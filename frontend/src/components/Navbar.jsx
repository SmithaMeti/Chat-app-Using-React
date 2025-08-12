import React from "react";
import { Link } from "react-router-dom";
import "../styles/Navbar.css";

export default function Navbar({ onLogout }) {
  return (
    <nav className="navbar">
      <ul className="navbar-nav">
        <li className="nav-item">
          <Link to="/" className="nav-link">Rooms</Link>
        </li>
        <li className="nav-item">
          <button onClick={onLogout} className="nav-link logout-btn">Logout</button>
        </li>
      </ul>
    </nav>
  );
}