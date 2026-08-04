type MediaLibraryModule = typeof import("@alsocoder/apna-media-library")

export function importMediaLibrary(): Promise<MediaLibraryModule> {
  return import("@alsocoder/apna-media-library")
}
