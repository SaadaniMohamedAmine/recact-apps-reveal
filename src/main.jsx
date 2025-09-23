import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { ProdsProvider } from "./ProductsContext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <ProdsProvider>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </ProdsProvider>
  </StrictMode>
);
