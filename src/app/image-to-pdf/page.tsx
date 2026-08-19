import type { Metadata } from "next";
import { ImageToPdfClient } from "@/components/tools/ImageToPdfClient";

export const metadata: Metadata = {
  title: "Image to PDF",
  description: "Convert multiple images into a single PDF with adjustable page size, orientation, and margins.",
};

export default function ImageToPdfPage() {
  return <ImageToPdfClient />;
}
