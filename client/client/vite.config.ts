import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import path from "path";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: { "@": path.resolve(__dirname, "./src") },
    dedupe: ["react", "react-dom"],
  },
  server: {
    // In dev the browser talks only to Vite; Vite forwards /api to the ASP.NET API.
    // Same origin for the browser, so no CORS and no self-signed certificate prompts.
    proxy: {
      "/api": {
        target: "https://localhost:7131",
        changeOrigin: true,
        secure: false,
      },
    },
  },
});
