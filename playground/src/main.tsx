import { StrictMode } from "react"
import { createRoot } from "react-dom/client"

import App from "./App"
import { PlaygroundMediaProvider } from "./playground-media-provider"
import "./index.css"
import "@alsocoder/apna-media-library/styles.css"

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <PlaygroundMediaProvider>
      <App />
    </PlaygroundMediaProvider>
  </StrictMode>
)
