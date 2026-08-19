"use client";

import NextImage from "next/image";
import { useState } from "react";
import { Download, GripVertical, RotateCw, Trash2 } from "lucide-react";
import { jsPDF } from "jspdf";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";

export function ImageToPdfClient() {
  const [images, setImages] = useState<Array<{ id: string; file: File; previewUrl: string; rotation: number }>>([]);
  const [pageSize, setPageSize] = useState("A4");
  const [orientation, setOrientation] = useState("Auto");
  const [fitMode, setFitMode] = useState("Fit to page");
  const [margin, setMargin] = useState("Medium");
  const [fileName, setFileName] = useState("converted-document");
  const [pdfUrl, setPdfUrl] = useState<string | null>(null);

  const handleFiles = (incoming: File[]) => {
    const nextItems = incoming.map((file) => ({
      id: crypto.randomUUID(),
      file,
      previewUrl: URL.createObjectURL(file),
      rotation: 0,
    }));
    setImages((current) => [...current, ...nextItems]);
  };

  const handleRotate = (id: string) => {
    setImages((current) => current.map((item) => (item.id === id ? { ...item, rotation: (item.rotation + 90) % 360 } : item)));
  };

  const handleConvert = async () => {
    if (!images.length) return;

    const pdf = new jsPDF({
      orientation: orientation === "Landscape" ? "landscape" : "portrait",
      unit: "mm",
      format: pageSize.toLowerCase() === "a4" ? "a4" : pageSize.toLowerCase() === "a5" ? "a5" : "letter",
    });

    const marginMap = { None: 0, Small: 5, Medium: 10, Large: 15 } as const;
    const pageMargin = marginMap[margin as keyof typeof marginMap] ?? 10;
    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    for (let index = 0; index < images.length; index += 1) {
      const image = images[index];
      const img = new window.Image();
      img.src = image.previewUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("Unable to load image."));
      });

      const usableWidth = pageWidth - pageMargin * 2;
      const usableHeight = pageHeight - pageMargin * 2;
      const ratio = Math.min(usableWidth / img.width, usableHeight / img.height);
      const width = img.width * ratio;
      const height = img.height * ratio;
      const x = (pageWidth - width) / 2;
      const y = (pageHeight - height) / 2;

      pdf.addImage(img, "JPEG", x, y, width, height, undefined, "FAST");
      if (index < images.length - 1) pdf.addPage();
    }

    const output = pdf.output("blob");
    const finalUrl = URL.createObjectURL(output);
    setPdfUrl(finalUrl);
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Image to PDF</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <FileDropzone onFilesSelected={handleFiles} accept="image/jpeg,image/png,image/webp,image/avif" multiple maxSizeMb={20} helperText="JPG, JPEG, PNG, WEBP, AVIF • Max 20 MB" />

          {images.length ? (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              {images.map((image, index) => (
                <div key={image.id} className="flex items-center gap-3 rounded-xl border border-slate-200 p-2">
                  <div className="flex cursor-grab items-center justify-center rounded-xl bg-slate-100 p-2 text-slate-500"><GripVertical className="h-4 w-4" /></div>
                  <NextImage src={image.previewUrl} alt={image.file.name} width={56} height={56} unoptimized className="h-14 w-14 rounded-lg object-cover" />
                  <div className="min-w-0 flex-1">
                    <div className="truncate text-sm font-medium text-slate-900">{index + 1}. {image.file.name}</div>
                  </div>
                  <button type="button" onClick={() => handleRotate(image.id)} className="rounded-full border border-slate-200 p-2 text-slate-600" aria-label={`Rotate ${image.file.name}`}>
                    <RotateCw className="h-4 w-4" />
                  </button>
                  <button type="button" onClick={() => setImages((current) => current.filter((item) => item.id !== image.id))} className="rounded-full border border-slate-200 p-2 text-slate-600" aria-label={`Remove ${image.file.name}`}>
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <label className="text-sm font-medium text-slate-700">Page size</label>
            <select value={pageSize} onChange={(event) => setPageSize(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>A4</option>
              <option>A5</option>
              <option>Letter</option>
              <option>Original</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Orientation</label>
            <select value={orientation} onChange={(event) => setOrientation(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>Portrait</option>
              <option>Landscape</option>
              <option>Auto</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Image fitting</label>
            <select value={fitMode} onChange={(event) => setFitMode(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>Fit to page</option>
              <option>Fill page</option>
              <option>Original size</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Margins</label>
            <select value={margin} onChange={(event) => setMargin(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>None</option>
              <option>Small</option>
              <option>Medium</option>
              <option>Large</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">PDF filename</label>
            <input value={fileName} onChange={(event) => setFileName(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5" />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handleConvert} disabled={!images.length} className="flex-1 rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50">
              Convert to PDF
            </button>
            <button type="button" onClick={() => setImages([])} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              Clear all
            </button>
          </div>
        </div>
      </div>

      {pdfUrl ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Ready to download</div>
              <div className="mt-2 text-xl font-semibold text-slate-900">{fileName}.pdf</div>
            </div>
            <a href={pdfUrl} download={`${fileName}.pdf`} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white">
              <Download className="h-4 w-4" /> Download PDF
            </a>
          </div>
        </div>
      ) : null}
    </Container>
  );
}
