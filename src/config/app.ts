export const APP_CONFIG = {
  name: "Smart Compress",
  tagline: "Compress & Convert Your Files",
  appUrl: process.env.NEXT_PUBLIC_APP_URL ?? "http://localhost:3000",
  maxImageSizeMb: Number(process.env.MAX_IMAGE_SIZE_MB ?? 20),
  maxPdfSizeMb: Number(process.env.MAX_PDF_SIZE_MB ?? 50),
  maxVideoSizeMb: Number(process.env.MAX_VIDEO_SIZE_MB ?? 500),
  storageProvider: process.env.STORAGE_PROVIDER ?? "local",
  storageBucket: process.env.STORAGE_BUCKET ?? "smart-compress-temp",
} as const;

export const MAX_COMPRESSION_ITERATIONS = 5;
