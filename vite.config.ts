import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tailwindcss()],
  optimizeDeps: {
    exclude: ["@instantdb/platform"],
  },
  resolve: {
    alias: {
      "@instantdb/platform":
        "/home/drew/programs/instant/client/packages/platform/dist/esm",
    },
  },
});
