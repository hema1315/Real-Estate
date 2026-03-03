import React from "react";
import "./slider.css";
// import data from "../../utils/slider.json";
import img1 from "../../../public/r1.png";
import img2 from "../../../public/r2.png";
import img3 from "../../../public/r3.png";

const Slider = () => {
  let data = [
    {
      name: "Aliva Priva Jardin",
      price: "47,043",
      detail:
        "Jakarta Garden City Street, Cakung. Pulo Gadung, Jakarta Timur, DKI Jakarta",
      image: img1,
    },
    {
      name: "Asatti Garden City",
      price: "66,353",
      detail:
        "Pahlawan Street XVII No.215, Cinangka, Sawangan, Depok, Jawa Barat",
      image: img2,
    },
    {
      name: "Citralan Puri Serang",
      price: "35,853",
      detail:
        "Ruko Puri Indah Residence Block A7, Lingkar Street, Ciracas, Serang, Banten",
      image: img3,
    },
  ];

  return (
    <section id="slider" className="r-wrapper">
      <div className="paddings innerWidth r-container">
        <div className="r-head flexColStart">
          <span className="orangeText">Best Choices</span>
          <span className="primaryText">Popular Residencies</span>
        </div>
        <div className="slide">
          {data.map((card, i) => {
            return (
              <div key={i}>
                <div className="flexColStart r-card">
                  <img src={card.image} alt="" />
                  <span className="secondaryText r-price">
                    <span style={{ color: "orange" }}>$</span>
                    <span>{card.price}</span>
                  </span>
                  <span className="primaryText">{card.name}</span>
                  <span className="secondaryText">{card.detail}</span>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Slider;
