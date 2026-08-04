import path from "node:path"
import { fileURLToPath } from "node:url"
import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import tailwindcss from "@tailwindcss/vite"

const dir = path.dirname(fileURLToPath(import.meta.url))

export default defineConfig({
  plugins: [react(), tailwindcss()],
  resolve: {
    alias: [
      {
        find: /^@alsocoder\/apna-media-library$/,
        replacement: path.resolve(
          dir,
          "node_modules/@alsocoder/apna-media-library/dist/index.js"
        ),
      },
      {
        find: /^@alsocoder\/apna-upload$/,
        replacement: path.resolve(
          dir,
          "node_modules/@alsocoder/apna-upload/dist/index.js"
        ),
      },
    ],
  },
  optimizeDeps: {
    include: ["@alsocoder/apna-media-library", "@alsocoder/apna-upload"],
  },
  server: {
    port: 5179,
  },
})
