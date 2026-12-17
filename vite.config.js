import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// base "./" permite desplegar en GitHub Pages, Netlify o un dominio propio
export default defineConfig({ base: "./", plugins: [react()] });
