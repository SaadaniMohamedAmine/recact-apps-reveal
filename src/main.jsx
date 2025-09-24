import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import "./index.css";
import App from "./App.jsx";
import { ProdsProvider } from "./ProductsContext.jsx";
import { AuthProvider } from "./Authcontext.jsx";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <AuthProvider>
      <ProdsProvider>
        <BrowserRouter>
          <App />
        </BrowserRouter>
      </ProdsProvider>
    </AuthProvider>
  </StrictMode>
);
