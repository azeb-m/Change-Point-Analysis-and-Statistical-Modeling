import React from "react";
import { NavLink } from "react-router-dom";
import "./Navbar.css";

export default function Navbar() {
  return (
    <nav className="navbar">
      <div className="logo">Market Dashboard</div>
      <ul className="nav-links">
        <li><NavLink to="/prices">Prices</NavLink></li>
        <li><NavLink to="/events">Events</NavLink></li>
        <li><NavLink to="/change_points">Change Points</NavLink></li>
        <li><NavLink to="/analysis">Analysis</NavLink></li>
        <li><NavLink to="/correlation">Correlation</NavLink></li>
      </ul>
    </nav>
  );
}
