import React from "react";
import logo from "../assets/Vegeta-Icon.jpg";
import { Link, NavLink, useNavigate } from "react-router-dom";

const Navbar = () => {
  const navigation = useNavigate();

  return (
    <div>
      <img src={logo} alt="Vegeta-Ultra Ego" />
      <div>
        <ul>
          <NavLink to="/About">
            <li>About</li>
          </NavLink>
          <NavLink to="/Product">
            <li>Products</li>
          </NavLink>
          <NavLink to="/Contact">
            <li>Contact</li>
          </NavLink>
          <NavLink to="/">
            <li>Home</li>
          </NavLink>
          <NavLink to="jobs">
            <li>Jobs</li>
          </NavLink>
        </ul>
        <button onClick={() => navigation("/Product")}>Get Started</button>
      </div>
    </div>
  );
};

export default Navbar;
