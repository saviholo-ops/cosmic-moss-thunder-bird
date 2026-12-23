import { fileURLToPath } from "node:url";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

/** Static build for https://saviholo-ops.github.io/GetBigger/ — not used by the Vercel app. */
export default defineConfig({
  root: fileURLToPath(new URL("./pages", import.meta.url)),
  base: "/GetBigger/",
  publicDir: "public",
  plugins: [tailwindcss(), react()],
  resolve: {
    tsconfigPaths: true,
    alias: { "@": fileURLToPath(new URL("./src", import.meta.url)) },
  },
  build: {
    outDir: fileURLToPath(new URL("./dist-pages", import.meta.url)),
    emptyOutDir: true,
  },
});
