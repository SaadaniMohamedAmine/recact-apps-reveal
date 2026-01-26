import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    port: 3000,
  },
  // @ts-ignore
  test: {
    // This is for Vitest (optional)
    globals: true,
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts", // if using Vitest
    css: true,
  },
});
