import type { Metadata } from "next";
import { PdfCompressorClient } from "@/components/tools/PdfCompressorClient";

export const metadata: Metadata = {
  title: "PDF Compressor",
  description: "Compress PDFs using recommended, high-compression, or maximum-compression modes.",
};

export default function PdfCompressorPage() {
  return <PdfCompressorClient />;
}
