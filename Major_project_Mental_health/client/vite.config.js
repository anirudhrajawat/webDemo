import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite dev server proxies /api calls to the Express server so you don't
// hit CORS issues while developing locally.
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      "/api": {
        target: "http://localhost:5000",
        changeOrigin: true
      }
    }
  }
});
