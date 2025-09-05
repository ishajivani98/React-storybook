import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import dts from "vite-plugin-dts";

// Vite config for building login-ui as a library
export default defineConfig({
  plugins: [
    react(),
    dts({ insertTypesEntry: true }), // generate .d.ts type definitions
  ],
  build: {
    lib: {
      entry: "src/index.ts", // 👈 main entry for your library
      name: "login-ui",
      fileName: (format) => `login-ui.${format}.js`,
    },
    rollupOptions: {
      external: ["react", "react-dnpm iom"], // don’t bundle React
      output: {
        globals: {
          react: "React",
          "react-dom": "ReactDOM",
        },
      },
    },
  },
});
