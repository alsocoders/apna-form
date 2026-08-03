type MediaLibraryModule = typeof import("@alsocoder/apna-media-library")

export function importMediaLibrary(): Promise<MediaLibraryModule> {
  const specifier = "@alsocoder/apna-media-library"
  return Function("return import(arguments[0])")(specifier) as Promise<MediaLibraryModule>
}
