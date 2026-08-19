"use client";

import { useState } from "react";
import { ArrowDown, ArrowUp, Download, RotateCcw, RotateCw, Trash2 } from "lucide-react";
import { PDFDocument, degrees } from "pdf-lib";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";
import { formatFileSize } from "@/lib/size";

type PdfPageEntry = {
  id: string;
  index: number;
  rotation: number;
};

export function PdfEditorClient() {
  const [pdfFile, setPdfFile] = useState<File | null>(null);
  const [pages, setPages] = useState<PdfPageEntry[]>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [outputUrl, setOutputUrl] = useState<string | null>(null);

  const loadPdf = async (file: File) => {
    try {
      setError(null);
      setOutputUrl(null);

      const bytes = await file.arrayBuffer();
      const pdfDoc = await PDFDocument.load(bytes);
      const nextPages = Array.from({ length: pdfDoc.getPageCount() }, (_, index) => ({
        id: `${file.name}-${index}-${crypto.randomUUID()}`,
        index,
        rotation: 0,
      }));

      setPdfFile(file);
      setPages(nextPages);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to open this PDF.");
      setPdfFile(null);
      setPages([]);
    }
  };

  const movePage = (id: string, direction: -1 | 1) => {
    setPages((current) => {
      const index = current.findIndex((page) => page.id === id);
      if (index < 0) return current;

      const targetIndex = index + direction;
      if (targetIndex < 0 || targetIndex >= current.length) return current;

      const next = [...current];
      [next[index], next[targetIndex]] = [next[targetIndex], next[index]];
      return next;
    });
  };

  const rotatePage = (id: string, delta: number) => {
    setPages((current) =>
      current.map((page) => {
        if (page.id !== id) return page;
        return {
          ...page,
          rotation: (page.rotation + delta + 360) % 360,
        };
      }),
    );
  };

  const removePage = (id: string) => {
    setPages((current) => current.filter((page) => page.id !== id));
  };

  const handleSave = async () => {
    if (!pdfFile || !pages.length) return;

    try {
      setIsProcessing(true);
      setError(null);

      const sourceBytes = await pdfFile.arrayBuffer();
      const sourcePdf = await PDFDocument.load(sourceBytes);
      const outputPdf = await PDFDocument.create();

      for (const page of pages) {
        const [copiedPage] = await outputPdf.copyPages(sourcePdf, [page.index]);
        copiedPage.setRotation(degrees(page.rotation));
        outputPdf.addPage(copiedPage);
      }

      const savedBytes = await outputPdf.save();
      const blob = new Blob([new Uint8Array(savedBytes)], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      setOutputUrl(url);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to save the edited PDF.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clearPdf = () => {
    setPdfFile(null);
    setPages([]);
    setOutputUrl(null);
    setError(null);
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">PDF Editor</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <FileDropzone
            onFilesSelected={(files) => {
              if (files[0]) {
                void loadPdf(files[0]);
              }
            }}
            accept="application/pdf"
            multiple={false}
            maxSizeMb={80}
            helperText="PDF • Max 80 MB"
          />

          {pdfFile ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900">{pdfFile.name}</div>
                  <div className="text-sm text-slate-500">{formatFileSize(pdfFile.size)}</div>
                </div>
                <button type="button" onClick={clearPdf} className="rounded-full border border-slate-200 p-2 text-slate-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {pages.length ? (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              {pages.map((page, index) => (
                <div key={page.id} className="flex flex-col gap-3 rounded-xl border border-slate-200 p-3 sm:flex-row sm:items-center">
                  <div className="flex h-16 w-12 items-center justify-center rounded-lg bg-slate-100 text-xs font-semibold text-slate-700">
                    {index + 1}
                  </div>

                  <div className="min-w-0 flex-1">
                    <div className="text-sm font-medium text-slate-900">Page {page.index + 1}</div>
                    <div className="text-xs text-slate-500">Rotation: {page.rotation}°</div>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button type="button" onClick={() => movePage(page.id, -1)} disabled={index === 0} className="rounded-full border border-slate-200 p-2 text-slate-600 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Move page up">
                      <ArrowUp className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => movePage(page.id, 1)} disabled={index === pages.length - 1} className="rounded-full border border-slate-200 p-2 text-slate-600 disabled:cursor-not-allowed disabled:opacity-40" aria-label="Move page down">
                      <ArrowDown className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => rotatePage(page.id, -90)} className="rounded-full border border-slate-200 p-2 text-slate-600" aria-label="Rotate left">
                      <RotateCcw className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => rotatePage(page.id, 90)} className="rounded-full border border-slate-200 p-2 text-slate-600" aria-label="Rotate right">
                      <RotateCw className="h-4 w-4" />
                    </button>
                    <button type="button" onClick={() => removePage(page.id)} className="rounded-full border border-slate-200 p-2 text-slate-600" aria-label="Remove page">
                      <Trash2 className="h-4 w-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Pages loaded</div>
            <div className="mt-1 text-2xl font-semibold text-slate-900">{pages.length}</div>
          </div>

          <div className="space-y-3 text-sm text-slate-600">
            <div className="rounded-xl border border-slate-200 p-3">Reorder pages by moving them up or down.</div>
            <div className="rounded-xl border border-slate-200 p-3">Rotate any page in 90° increments.</div>
            <div className="rounded-xl border border-slate-200 p-3">Remove pages you do not want in the final file.</div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => void handleSave()} disabled={!pdfFile || !pages.length || isProcessing} className="flex-1 rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
              {isProcessing ? "Saving..." : "Save edited PDF"}
            </button>
            <button type="button" onClick={clearPdf} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              Clear
            </button>
          </div>

          {error ? <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div> : null}
        </div>
      </div>

      {outputUrl ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Edited PDF ready</div>
              <div className="mt-2 text-xl font-semibold text-slate-900">{pdfFile?.name.replace(/\.pdf$/i, "") || "edited-file"}-edited.pdf</div>
            </div>
            <a href={outputUrl} download={`${(pdfFile?.name || "edited-file").replace(/\.pdf$/i, "")}-edited.pdf`} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white">
              <Download className="h-4 w-4" /> Download
            </a>
          </div>
        </div>
      ) : null}
    </Container>
  );
}
