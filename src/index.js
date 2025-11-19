import React from "react";
import ReactDOM from "react-dom/client";
import { Counter } from "./component";
// import { Counter } from "./component-new";

const App = () => (
  <div>
    <Counter />
  </div>
);

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(
  <React.StrictMode>
    <App />
  </React.StrictMode>
);
