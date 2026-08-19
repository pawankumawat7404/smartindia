import { MAX_COMPRESSION_ITERATIONS } from "@/config/app";
import { parseFileSize } from "@/lib/size";
import type { ImageCompressionOptions, CompressionResult } from "@/types/index";

export class BrowserImageCompressor {
  async compress(file: File, options: ImageCompressionOptions): Promise<CompressionResult> {
    const quality = Math.max(0.2, Math.min(0.95, options.quality ?? 0.75));
    const targetBytes = options.targetSize ? parseFileSize(options.targetSize, options.unit) : 0;

    const originalBytes = file.size;
    const imageUrl = URL.createObjectURL(file);
    const image = await this.loadImage(imageUrl);
    const canvas = document.createElement("canvas");
    const context = canvas.getContext("2d");

    if (!context) {
      throw new Error("Unable to process image on this browser.");
    }

    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    context.drawImage(image, 0, 0);

    const mimeType = options.format && options.format !== "original" ? options.format : file.type || "image/jpeg";
    let qualityValue = quality;
    let compressedBlob: Blob | null = null;
    let currentBytes = originalBytes;
    let bestBytes = originalBytes;
    let achievedTarget = false;

    for (let iteration = 0; iteration < MAX_COMPRESSION_ITERATIONS; iteration += 1) {
      compressedBlob = await new Promise<Blob>((resolve, reject) => {
        canvas.toBlob(
          (blob) => {
            if (!blob) return reject(new Error("Compression failed."));
            resolve(blob);
          },
          mimeType,
          qualityValue,
        );
      });

      currentBytes = compressedBlob.size;
      bestBytes = Math.min(bestBytes, currentBytes);

      if (targetBytes > 0 && currentBytes <= targetBytes) {
        achievedTarget = true;
        break;
      }

      qualityValue = Math.max(0.2, qualityValue * 0.82);
    }

    const finalBlob = compressedBlob ?? new Blob([file], { type: mimeType });
    const fileName = file.name.replace(/\.[^/.]+$/, "") + "-compressed" + this.extensionFromMime(mimeType);

    URL.revokeObjectURL(imageUrl);

    return {
      originalBytes,
      compressedBytes: finalBlob.size,
      percentReduced: (1 - finalBlob.size / Math.max(originalBytes, 1)) * 100,
      achievedTarget,
      message: targetBytes > 0 && !achievedTarget ? "Target size could not be reached without significant quality loss. The closest optimized version has been generated." : "File processed successfully.",
      fileName,
      mimeType,
      blob: finalBlob,
      url: URL.createObjectURL(finalBlob),
    };
  }

  private loadImage(src: string): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => resolve(img);
      img.onerror = () => reject(new Error("Image could not be loaded."));
      img.src = src;
    });
  }

  private extensionFromMime(mimeType: string): string {
    if (mimeType.includes("webp")) return ".webp";
    if (mimeType.includes("avif")) return ".avif";
    return ".jpg";
  }
}
