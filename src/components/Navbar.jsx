import React from 'react'
import { NavLink } from "react-router-dom";
import "./Navbar.css";

const Navbar = () => {
  return (
    <div className="navbar">
  <NavLink to="/" end>Home</NavLink>
  <NavLink to="/pastes">Pastes</NavLink>
</div>
  )
}

export default Navbar
