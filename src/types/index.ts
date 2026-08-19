export type SizeUnit = "KB" | "MB" | "GB";
export type ToolStatus = "idle" | "selected" | "validating" | "uploading" | "processing" | "completed" | "failed" | "cancelled";

export interface CompressionResult {
  originalBytes: number;
  compressedBytes: number;
  percentReduced: number;
  achievedTarget: boolean;
  message: string;
  fileName: string;
  mimeType?: string;
  blob?: Blob;
  url?: string;
}

export interface ImageCompressionOptions {
  targetSize?: number;
  unit: SizeUnit;
  quality: number;
  format?: "original" | "image/jpeg" | "image/webp" | "image/avif";
}

export interface PdfCompressionOptions {
  mode: "recommended" | "high" | "maximum";
  targetSize?: number;
  unit: SizeUnit;
}

export interface VideoCompressionOptions {
  targetSize?: number;
  unit: SizeUnit;
  preset: "Recommended" | "Balanced" | "High Compression" | "Maximum Compression";
  quality: "Low" | "Medium" | "High";
  outputFormat: "mp4" | "webm" | "mov";
  resolution?: "1080p" | "720p" | "480p" | "Original";
}

export interface ImageToPdfOptions {
  pageSize: "A4" | "A5" | "Letter" | "Original";
  orientation: "Portrait" | "Landscape" | "Auto";
  fitMode: "Fit to page" | "Fill page" | "Original size";
  margin: "None" | "Small" | "Medium" | "Large";
  fileName?: string;
}

export interface FileStorage {
  upload(file: File): Promise<string>;
  download(key: string): Promise<Buffer>;
  delete(key: string): Promise<void>;
}

export interface ApiResponse<T = unknown> {
  success: boolean;
  data?: T;
  message: string;
}
