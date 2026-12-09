import React from "react";
import ReactDOM from "react-dom/client";
import { App } from "./RedesignApp";
import { Concepts } from "./Concepts";
import "./redesign.css";

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {new URLSearchParams(location.search).has("previous") ? <App /> : <Concepts />}
  </React.StrictMode>,
);
