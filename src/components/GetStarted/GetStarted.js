import React from "react";
import "./getstarted.css";

const GetStarted = () => {
  return (
    <section id="started" className="g-wrapper">
      <div className="paddings innerWidth g-container">
        <div className="flexColCenter inner-container">
          <span className="primaryText">Get started with Homyz</span>
          <span className="secondaryText">
            Subscribe and find super attractive price quotes from us.
            <br />
            Find your residence soon
          </span>
          <button className="button">
            <a href="https://www.facebook.com/ibrahim.mahmoud.226325?locale=ar_AR">
              Get Started
            </a>
          </button>
        </div>
      </div>
    </section>
  );
};

export default GetStarted;
