import { fileURLToPath, URL } from "node:url";
import { voidReact } from "@void/react/plugin";
import tailwindcss from "@tailwindcss/vite";
import { defineConfig } from "vite";
import { voidPlugin } from "void";

export default defineConfig({
  plugins: [voidPlugin(), voidReact(), tailwindcss()],
  resolve: {
    alias: {
      "@": fileURLToPath(new URL("./src", import.meta.url)),
    },
  },
});
