import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import "./index.css";
import App from "./App.js";

const client = new QueryClient();

//@ts-ignore
createRoot(document.getElementById("root")).render(
  <StrictMode>
    <QueryClientProvider client={client} >
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </QueryClientProvider>
  </StrictMode>
);
