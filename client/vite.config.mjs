import { defineConfig } from "vite";

export default defineConfig({
  server: {
    port: 3000,
    strictPort: true,
    proxy: { "/api": "http://localhost:5000" },
  },
  build: { outDir: "build" },
});
