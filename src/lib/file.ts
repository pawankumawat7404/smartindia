export type SupportedMime = "image/jpeg" | "image/png" | "image/webp" | "image/avif" | "application/pdf" | "video/mp4" | "video/quicktime" | "video/webm" | "video/x-msvideo";

export function getFileExtension(fileName: string): string {
  const parts = fileName.split(".");
  return parts.length > 1 ? parts[parts.length - 1].toLowerCase() : "";
}

export function sanitizeFilename(fileName: string): string {
  return fileName
    .replace(/\s+/g, "-")
    .replace(/[^a-zA-Z0-9_.-]/g, "")
    .replace(/-+/g, "-")
    .slice(0, 180) || "file";
}

export function isImageType(file: File): boolean {
  const allowed = ["image/jpeg", "image/png", "image/webp", "image/avif"];
  return allowed.includes(file.type) || ["jpg", "jpeg", "png", "webp", "avif"].includes(getFileExtension(file.name));
}

export function isPdfType(file: File): boolean {
  return file.type === "application/pdf" || getFileExtension(file.name) === "pdf";
}

export function isVideoType(file: File): boolean {
  const allowed = ["video/mp4", "video/quicktime", "video/webm", "video/x-msvideo"];
  return allowed.includes(file.type) || ["mp4", "mov", "webm", "avi"].includes(getFileExtension(file.name));
}

export function isDuplicateFile(file: File, previous: File[]): boolean {
  return previous.some((item) => item.name === file.name && item.size === file.size && item.lastModified === file.lastModified);
}
