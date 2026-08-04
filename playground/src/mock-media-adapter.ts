import type {
  ApnaMediaAdapter,
  ApnaMediaFolder,
  ApnaMediaItem,
} from "@alsocoder/apna-media-library"

const DEMO_PDF_BASE64 =
  "JVBERi0xLjQKJcTl8uXrp/Og0MTGCjQgMCBvYmoKPDwKL1R5cGUgL0NhdGFsb2cKL1BhZ2VzIDEgMCBSCj4+CmVuZG9iCjEgMCBvYmoKPDwKL1R5cGUgL1BhZ2VzCi9LaWRzIFsyIDAgUl0KL0NvdW50IDE+PmVuZG9iCjIgMCBvYmoKPDwKL1R5cGUgL1BhZ2UKL1BhcmVudCAxIDAgUgovTWVkaWFCb3ggWzAgMCAyMDAgMjAwXQovUmVzb3VyY2VzIDw8Ci9Gb250IDw8Ci9GMSA8PAovVHlwZSAvRm9udAovU3VidHlwZSAvVHlwZTEKL0Jhc2VGb250IC9UaW1lcy1Sb21hbgo+Pgo+Pgo+PgovQ29udGVudHMgMyAwIFIKPj4KZW5kb2JqCjMgMCBvYmoKPDwKL0xlbmd0aCA0NAo+PgpzdHJlYW0KQlQKL0YxIDEyIFRmCjEwMCA3MDAgVGQKKFBERiBkZW1vKSBUagpFVAplbmRzdHJlYW0KZW5kb2JqCnhyZWYKMCA0CjAwMDAwMDAwMDAgNjU1MzUgZgowMDAwMDAwMDE5IDAwMDAwIG4KMDAwMDAwMDA5MyAwMDAwMCBuCjAwMDAwMDAxNzQgMDAwMDAgbgowMDAwMDAwMzEyIDAwMDAwIG4KdHJhaWxlcgo8PAovU2l6ZSA0Ci9Sb290IDAgUgo+PgpzdGFydHhyZWYKMzkyCiUlRU9G"

const pdfBlobUrls = new Map<string, string>()

function base64ToBlob(base64: string, mime: string) {
  const binary = atob(base64)
  const bytes = new Uint8Array(binary.length)
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i)
  }
  return new Blob([bytes], { type: mime })
}

function createPdfBlobUrl() {
  return URL.createObjectURL(base64ToBlob(DEMO_PDF_BASE64, "application/pdf"))
}

function registerPdfBlobUrl(storedPath: string, source?: File | Blob) {
  const blob =
    source instanceof File || source instanceof Blob
      ? source
      : base64ToBlob(DEMO_PDF_BASE64, "application/pdf")
  const existing = pdfBlobUrls.get(storedPath)
  if (existing) URL.revokeObjectURL(existing)
  pdfBlobUrls.set(storedPath, URL.createObjectURL(blob))
}

const demoPdfUrl = createPdfBlobUrl()
registerPdfBlobUrl("/uploads/documents/brochure.pdf")

const folders: ApnaMediaFolder[] = [
  { id: "misc", label: "Misc" },
  { id: "blog", label: "Blog" },
  { id: "blog/covers", label: "Blog / Covers" },
  { id: "documents", label: "Documents" },
]

let items: ApnaMediaItem[] = [
  {
    id: "seed-1",
    url: "/uploads/misc/hero.jpg",
    folder: "misc",
    originalName: "hero.jpg",
    mimeType: "image/jpeg",
  },
  {
    id: "seed-2",
    url: "/uploads/blog/cover-summer.webp",
    folder: "blog/covers",
    originalName: "cover-summer.webp",
    mimeType: "image/webp",
  },
  {
    id: "seed-3",
    url: "/uploads/blog/post-banner.png",
    folder: "blog",
    originalName: "post-banner.png",
    mimeType: "image/png",
  },
]

let nextId = 100

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms))
}

function paginate<T>(list: T[], page: number, limit: number) {
  const total = list.length
  const totalPages = Math.max(1, Math.ceil(total / limit))
  const start = (page - 1) * limit
  return {
    items: list.slice(start, start + limit),
    pagination: { page, limit, total, totalPages },
  }
}

export function createMockMediaAdapter(): ApnaMediaAdapter {
  return {
    async listFolders({ include = [] } = {}) {
      await delay(300)
      const map = new Map(folders.map((folder) => [folder.id, folder]))
      include.forEach((id) => {
        if (!map.has(id)) map.set(id, { id, label: id })
      })
      return [...map.values()]
    },

    async listMedia({ folder, page, limit }) {
      await delay(400)
      const filtered =
        folder && folder !== "all"
          ? items.filter((item) => item.folder === folder)
          : items
      return paginate(filtered, page, limit)
    },

    async upload(file, folder, onProgress) {
      onProgress?.(25)
      await delay(300)
      onProgress?.(75)
      await delay(200)

      const item: ApnaMediaItem = {
        id: `upload-${nextId++}`,
        url: `/uploads/${folder}/${file.name}`,
        folder,
        originalName: file.name,
        mimeType: file.type || "application/octet-stream",
      }

      items = [item, ...items]
      onProgress?.(100)
      return item
    },

    async delete(id) {
      await delay(200)
      items = items.filter((item) => item.id !== id)
    },
  }
}

export function resolvePlaygroundMediaUrl(path: string) {
  const normalized = path.startsWith("/") ? path : `/${path}`
  const name = normalized.split("/").pop() || "file"
  const lower = name.toLowerCase()

  if (lower.endsWith(".pdf")) {
    if (!pdfBlobUrls.has(normalized)) {
      registerPdfBlobUrl(normalized)
    }
    return pdfBlobUrls.get(normalized) || demoPdfUrl
  }

  if (/\.(png|jpe?g|webp|gif|svg|avif)$/.test(lower)) {
    const seed = encodeURIComponent(name)
    return `https://picsum.photos/seed/${seed}/640/480`
  }

  if (/\.(mp4|webm|mov)$/.test(lower)) {
    return "https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4"
  }

  return normalized
}
