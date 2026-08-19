import type { Metadata } from "next";
import { PdfEditorClient } from "@/components/tools/PdfEditorClient";

export const metadata: Metadata = {
  title: "PDF Editor",
  description: "Reorder pages, rotate pages, and remove unnecessary pages from PDFs in your browser.",
};

export default function PdfEditorPage() {
  return <PdfEditorClient />;
}
