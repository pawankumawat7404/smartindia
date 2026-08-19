export type PdfPageSize = "A4" | "A5" | "Letter" | "Original";
export type PdfOrientation = "Portrait" | "Landscape" | "Auto";
export type PdfFitMode = "Fit to page" | "Fill page" | "Original size";
export type PdfMargin = "None" | "Small" | "Medium" | "Large";

export interface ImageToPdfForm {
  pageSize: PdfPageSize;
  orientation: PdfOrientation;
  fitMode: PdfFitMode;
  margin: PdfMargin;
  fileName?: string;
}

export interface PdfImageItem {
  id: string;
  file: File;
  previewUrl: string;
  order: number;
  rotation: number;
}
