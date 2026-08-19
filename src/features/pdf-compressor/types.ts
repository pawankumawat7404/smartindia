export type PdfCompressionMode = "recommended" | "high" | "maximum";

export interface PdfCompressionForm {
  mode: PdfCompressionMode;
  targetSize: number;
  unit: "KB" | "MB" | "GB";
}
