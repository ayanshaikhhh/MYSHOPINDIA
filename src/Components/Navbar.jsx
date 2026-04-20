import React from "react";
import "../CSS/Navbar.css";
import Img22 from "../assets/22.jpeg";

function Navbar() {
  return (
    <div className="navbar">
      <div className="main-content">
        <div className="left">
          <div className="logo-img">
            <img src={Img22} alt="" />
          </div>
          <div>
            <ul className="nav-tag">
              <li>
                <a href="">Home</a>
              </li>
              <li>
                <a href="">About</a>
              </li>
              <li>
                <a href="">Categories</a>
              </li>
              <li>
                <a href="">Services</a>
              </li>
              <li>
                <a href="">Contact</a>
              </li>
            </ul>
          </div>
        </div>
        <div className="right">
          <div className="cart-collentions">
            <a href="">Cart</a>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Navbar;
