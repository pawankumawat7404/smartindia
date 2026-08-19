export type VideoPreset = "Recommended" | "Balanced" | "High Compression" | "Maximum Compression";

export interface VideoCompressionForm {
  targetSize: number;
  unit: "KB" | "MB" | "GB";
  preset: VideoPreset;
  quality: "Low" | "Medium" | "High";
  outputFormat: "mp4" | "webm" | "mov";
  resolution?: "1080p" | "720p" | "480p" | "Original";
}
