import React from "react";
import ReactDOM from "react-dom/client";

import App from "./App";
import { ThemeProvider } from "./hooks/useTheme";
import { SmoothScroll } from "./components/providers/SmoothScroll";

import "./index.css";

ReactDOM.createRoot(document.getElementById("root")!).render(
  <React.StrictMode>
    <SmoothScroll>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </SmoothScroll>
  </React.StrictMode>,
);
