import { defineConfig } from "vite"
import react from "@vitejs/plugin-react"
import { files } from "./scripts/agent-files.mjs"

// The build writes these files to dist; this makes the same URLs work in `npm run dev`.
const agentFiles = {
  name: "agent-files",
  configureServer(server) {
    server.middlewares.use((req, res, next) => {
      const name = req.url.split("?")[0].slice(1)
      if (!Object.hasOwn(files, name)) return next()
      res.setHeader("Content-Type", name.endsWith(".json") ? "application/json" : "text/plain; charset=utf-8")
      res.end(files[name])
    })
  },
}

export default defineConfig({ plugins: [react(), agentFiles] })
