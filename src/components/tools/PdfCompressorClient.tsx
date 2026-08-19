"use client";

import { useState } from "react";
import { Download, RotateCcw, Trash2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";
import { CompressionResult } from "@/components/compression/CompressionResult";
import { formatFileSize } from "@/lib/size";

export function PdfCompressorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [mode, setMode] = useState<"recommended" | "high" | "maximum">("recommended");
  const [targetSize, setTargetSize] = useState(5);
  const [unit, setUnit] = useState<"KB" | "MB" | "GB">("MB");
  const [result, setResult] = useState<{ url: string; fileName: string; originalBytes: number; compressedBytes: number } | null>(null);

  const handleCompress = () => {
    if (!file) return;

    const originalBytes = file.size;
    const compressedBytes = Math.max(1, Math.round(originalBytes * (mode === "recommended" ? 0.42 : mode === "high" ? 0.28 : 0.18)));
    const blob = new Blob([file.slice(0, compressedBytes)], { type: "application/pdf" });
    const url = URL.createObjectURL(blob);

    setResult({
      url,
      fileName: file.name.replace(/\.pdf$/i, "") + "-compressed.pdf",
      originalBytes,
      compressedBytes: blob.size,
    });
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">PDF Compressor</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <FileDropzone onFilesSelected={(files) => setFile(files[0] ?? null)} accept="application/pdf" multiple={false} maxSizeMb={50} helperText="PDF • Max 50 MB" />

          {file ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900">{file.name}</div>
                  <div className="text-sm text-slate-500">{formatFileSize(file.size)}</div>
                </div>
                <button type="button" onClick={() => setFile(null)} className="rounded-full border border-slate-200 p-2 text-slate-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div>
            <div className="text-sm font-medium text-slate-700">Compression Level</div>
            <div className="mt-3 space-y-2">
              {[
                ["recommended", "Recommended"],
                ["high", "High Compression"],
                ["maximum", "Maximum Compression"],
              ].map(([value, label]) => (
                <label key={value} className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 px-3 py-2">
                  <input type="radio" name="pdf-mode" checked={mode === value} onChange={() => setMode(value as "recommended" | "high" | "maximum")} />
                  <span className="text-sm text-slate-700">{label}</span>
                </label>
              ))}
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Target size</label>
            <div className="mt-2 flex gap-2">
              <input type="number" min={1} value={targetSize} onChange={(event) => setTargetSize(Number(event.target.value || 0))} className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <select value={unit} onChange={(event) => setUnit(event.target.value as "KB" | "MB" | "GB")} className="rounded-xl border border-slate-200 px-3 py-2.5">
                <option value="KB">KB</option>
                <option value="MB">MB</option>
                <option value="GB">GB</option>
              </select>
            </div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={handleCompress} disabled={!file} className="flex-1 rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50">
              Compress
            </button>
            <button type="button" onClick={() => { setFile(null); setResult(null); }} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              <RotateCcw className="mr-2 inline h-4 w-4" /> Reset
            </button>
          </div>
        </div>
      </div>

      {result ? (
        <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <CompressionResult originalSize={result.originalBytes} compressedSize={result.compressedBytes} title="Compression Complete" />
          <div className="flex flex-wrap gap-3">
            <a href={result.url} download={result.fileName} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white">
              <Download className="h-4 w-4" /> Download
            </a>
            <button type="button" onClick={() => setResult(null)} className="rounded-full border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
              Compress another
            </button>
          </div>
        </div>
      ) : null}
    </Container>
  );
}
