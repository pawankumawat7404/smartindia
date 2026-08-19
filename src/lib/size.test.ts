import { describe, expect, it } from "vitest";
import { calculateCompressionPercentage, formatFileSize, parseFileSize, validateTargetSize } from "@/lib/size";

describe("size utilities", () => {
  it("converts values using binary units", () => {
    expect(parseFileSize(1, "KB")).toBe(1024);
    expect(parseFileSize(2, "MB")).toBe(2 * 1024 * 1024);
  });

  it("formats sizes for display", () => {
    expect(formatFileSize(1536)).toBe("1.5 KB");
  });

  it("calculates compression percentage", () => {
    expect(calculateCompressionPercentage(1000, 400)).toBeCloseTo(60, 5);
  });

  it("validates target sizes", () => {
    const result = validateTargetSize(2, "MB", 10 * 1024 * 1024);
    expect(result.valid).toBe(true);
    expect(result.bytes).toBe(2 * 1024 * 1024);
  });
});
