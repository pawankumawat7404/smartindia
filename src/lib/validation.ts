import { z } from "zod";

export const imageExtensionSchema = z.enum(["jpg", "jpeg", "png", "webp", "avif"]);
export const pdfExtensionSchema = z.enum(["pdf"]);
export const videoExtensionSchema = z.enum(["mp4", "mov", "webm", "avi"]);

export const targetSizeSchema = z.object({
  value: z.number().positive(),
  unit: z.enum(["KB", "MB", "GB"]),
});

export const compressionSettingsSchema = z.object({
  quality: z.number().min(0.1).max(1),
  targetSize: z.number().positive().optional(),
  unit: z.enum(["KB", "MB", "GB"]),
});

export const appErrorSchema = z.object({
  success: z.boolean(),
  message: z.string(),
});
