import React from "react";
import "./logos.css";
import logo1 from "../../../public/prologis.png";
import logo2 from "../../../public/tower.png";
import logo3 from "../../../public/equinix.png";
import logo4 from "../../../public/realty.png";

const Logos = () => {
  return (
    <section className="c-wrapper">
      <div className="paddings innerWidth flexCenter c-container">
        <img src={logo1} alt="" />
        <img src={logo2} alt="" />
        <img src={logo3} alt="" />
        <img src={logo4} alt="" />
      </div>
    </section>
  );
};

export default Logos;
