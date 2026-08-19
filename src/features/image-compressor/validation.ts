import { z } from "zod";

export const imageCompressRequestSchema = z.object({
  fileName: z.string().min(1),
  fileType: z.enum(["image/jpeg", "image/png", "image/webp", "image/avif"]),
  size: z.number().positive(),
  quality: z.number().min(0.2).max(1),
  targetSize: z.number().positive().optional(),
  unit: z.enum(["KB", "MB", "GB"]).default("MB"),
});
