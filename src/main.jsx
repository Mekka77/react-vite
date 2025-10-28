import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.jsx";
import "./index.css";

ReactDOM.createRoot(document.getElementById("myapp")).render(
  <React.StrictMode>
    <Hello title="Mr" name="John" surname="Doe" />
  </React.StrictMode>,
);