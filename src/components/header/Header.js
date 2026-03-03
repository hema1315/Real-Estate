import React, { useState } from "react";
import logo from "../../../public/logo.png";
import "./Header.css";
import "../../app.css";
import { BiMenuAltRight } from "react-icons/bi";


export default function Header() {
  const [menuOpen, setmenuOpen] = useState(false);
  function getmenuStyles(menuOpen) {
    if (document.documentElement.clientWidth <= 800) {
      return { right: !menuOpen && "-100%" };
    }
  }
  return (
    <div>
      <section className="h-wrapper">
        <div className="flexCenter paddings innerWidth h-container">
          <img src={logo} alt="logo" width={100} />
         
          
            <div className="flexCenter h-menu" style={getmenuStyles(menuOpen)}>
              <a href="#slider">Residencies</a>
              <a href="#value">Our Value</a>
              <a href="#contact">Contact Us</a>
              <a href="#started">Get Started</a>
              <button className="button">
                <a href="#contact">Contact</a>
              </button>
            </div>
     
          <div
            className="menu-icon"
            onClick={() => setmenuOpen((prev) => !prev)}
          >
            <BiMenuAltRight size={30} />
          </div>
        </div>
      </section>
    </div>
  );
}
