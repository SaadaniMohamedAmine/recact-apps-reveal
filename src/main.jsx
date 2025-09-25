import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query"
import "./index.css";
import App from "./App.jsx";

const client = new QueryClientProvider()

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <BrowserRouter>
      <QueryClientProvider client={client}>
        <App />
      </QueryClientProvider>
    </BrowserRouter>
  </StrictMode>
);
