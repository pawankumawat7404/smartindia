export type SizeUnit = "KB" | "MB" | "GB";

const UNIT_BYTES: Record<SizeUnit, number> = {
  KB: 1024,
  MB: 1024 * 1024,
  GB: 1024 * 1024 * 1024,
};

export function formatFileSize(bytes: number, digits = 1): string {
  if (!Number.isFinite(bytes) || bytes <= 0) {
    return "0 KB";
  }

  const units = ["B", "KB", "MB", "GB"] as const;
  let value = bytes;
  let unitIndex = 0;

  while (value >= 1024 && unitIndex < units.length - 1) {
    value /= 1024;
    unitIndex += 1;
  }

  return `${value.toFixed(value >= 10 || unitIndex === 0 ? 0 : digits)} ${units[unitIndex]}`;
}

export function parseFileSize(value: number, unit: SizeUnit): number {
  if (!Number.isFinite(value) || value < 0) {
    return 0;
  }

  return value * UNIT_BYTES[unit];
}

export function calculateCompressionPercentage(original: number, compressed: number): number {
  if (!Number.isFinite(original) || original <= 0) {
    return 0;
  }

  const reduced = Math.max(0, original - compressed);
  return Math.min(100, (reduced / original) * 100);
}

export function validateTargetSize(value: number, unit: SizeUnit, maxBytes: number): {
  valid: boolean;
  bytes: number;
  message?: string;
} {
  const sizeBytes = parseFileSize(value, unit);

  if (!Number.isFinite(value) || value <= 0) {
    return { valid: false, bytes: 0, message: "Target size must be greater than 0." };
  }

  if (sizeBytes > maxBytes) {
    return {
      valid: false,
      bytes: sizeBytes,
      message: `Target size cannot exceed ${formatFileSize(maxBytes)}.`,
    };
  }

  return { valid: true, bytes: sizeBytes };
}
