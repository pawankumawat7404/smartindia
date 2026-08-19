export type ImageFormat = "image/jpeg" | "image/png" | "image/webp" | "image/avif";

export interface ImageItem {
  id: string;
  file: File;
  previewUrl: string;
  originalSize: number;
  compressedSize?: number;
  quality: number;
  status: "ready" | "processing" | "completed" | "failed";
  error?: string;
}

export interface ImageCompressionForm {
  targetSize: number;
  unit: "KB" | "MB" | "GB";
  quality: number;
  format: "original" | "image/jpeg" | "image/webp" | "image/avif";
}
