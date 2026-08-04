import { useState, type ReactNode } from "react"
import { ApnaMediaProvider } from "@alsocoder/apna-media-library"

import {
  createMockMediaAdapter,
  resolvePlaygroundMediaUrl,
} from "./mock-media-adapter"

export function PlaygroundMediaProvider({ children }: { children: ReactNode }) {
  const [adapter] = useState(() => createMockMediaAdapter())

  return (
    <ApnaMediaProvider
      adapter={adapter}
      canBrowse
      canUpload
      defaultFolder="misc"
      enableGlobalDrop
      enableToaster
      resolveUrl={resolvePlaygroundMediaUrl}
    >
      {children}
    </ApnaMediaProvider>
  )
}
