import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { ReactLenis } from "lenis/react";

import App from "./App.jsx";
import "./styles/global.css";
import "./styles/responsive.css";
import "lenis/dist/lenis.css";

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <ReactLenis root options={{ anchors: true }}>
      <App />
    </ReactLenis>
  </BrowserRouter>

);
