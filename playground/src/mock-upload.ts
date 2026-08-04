import type { ApnaUploadFn } from "@alsocoder/apna-upload"

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

export const mockUpload: ApnaUploadFn = async (file, { signal, onProgress }) => {
  for (const step of [20, 45, 70, 90, 100]) {
    if (signal.aborted) {
      throw new Error("Upload cancelled")
    }
    onProgress(step)
    await delay(150)
  }

  return {
    file: {
      path: `/uploads/mock/${file.name}`,
      name: file.name,
      size: file.size,
      type: file.type,
    },
  }
}
