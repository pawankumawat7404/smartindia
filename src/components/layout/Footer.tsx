import Link from "next/link";
import { Container } from "@/components/layout/Container";

export function Footer() {
  return (
    <footer className="border-t border-slate-200 bg-slate-50">
      <Container className="flex flex-col gap-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <div className="text-lg font-semibold text-slate-900">Smart Compress</div>
          <p className="mt-2 text-sm text-slate-600">Secure, fast, and privacy-focused file compression tools.</p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-sm text-slate-600">
          <Link href="/image-compressor">Image</Link>
          <Link href="/pdf-compressor">PDF</Link>
          <Link href="/video-compressor">Video</Link>
          <Link href="/image-to-pdf">Image to PDF</Link>
          <Link href="/pdf-editor">PDF Editor</Link>
          <Link href="/image-to-svg">Image to SVG</Link>
        </div>
      </Container>
    </footer>
  );
}
