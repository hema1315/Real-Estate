import React, { useState } from "react";
import "./app.css";
import "bootstrap/dist/css/bootstrap.min.css";
import Header from "./components/header/header";
import Hero from "./components/hero/Hero";
import Logos from "./components/logos/Logos";
import Slider from "./components/slider/Slider";
import Value from "./components/value/Value";
import Contact from "./components/contact/Contact";
import GetStarted from "./components/GetStarted/GetStarted";
import Footer from "./components/Footer/Footer";

export default function App() {
  return (
    <div className="App">
      <div>
        <div className="white-gradient" />
        <Header />
        <Hero />
      </div>
      <Logos />
      <Slider />
      <Value />
      <Contact />
      <GetStarted />
      <Footer />
    </div>
  );
}
