import React from "react";
import ReactDOM from "react-dom";
import "./app.css";
import App from "./app";
import { BrowserRouter } from "react-router-dom/cjs/react-router-dom.min";

ReactDOM.render(
  <BrowserRouter>
    <App />
  </BrowserRouter>,
  document.getElementById("root")
);
