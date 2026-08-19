import type { Metadata } from "next";
import { ImageCompressorClient } from "@/components/tools/ImageCompressorClient";

export const metadata: Metadata = {
  title: "Image Compressor",
  description: "Reduce JPEG, PNG, WEBP, and AVIF images to a target size with quality controls.",
};

export default function ImageCompressorPage() {
  return <ImageCompressorClient />;
}
