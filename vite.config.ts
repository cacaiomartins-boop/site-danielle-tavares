import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: { host: true, port: 8092 },
  // Duas páginas: o site e a Política de Privacidade
  build: { rollupOptions: { input: ["index.html", "privacidade.html"] } },
});
