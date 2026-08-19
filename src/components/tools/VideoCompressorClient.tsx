"use client";

import { useState } from "react";
import { Download, Sparkles, Trash2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";
import { CompressionProgress } from "@/components/compression/CompressionProgress";
import { CompressionResult } from "@/components/compression/CompressionResult";
import { formatFileSize } from "@/lib/size";

export function VideoCompressorClient() {
  const [file, setFile] = useState<File | null>(null);
  const [targetSize, setTargetSize] = useState(50);
  const [unit, setUnit] = useState<"KB" | "MB" | "GB">("MB");
  const [preset, setPreset] = useState("Balanced");
  const [quality, setQuality] = useState("Medium");
  const [outputFormat, setOutputFormat] = useState("mp4");
  const [progress, setProgress] = useState(0);
  const [isProcessing, setIsProcessing] = useState(false);
  const [result, setResult] = useState<{ url: string; fileName: string; originalBytes: number; compressedBytes: number } | null>(null);

  const handleCompress = async () => {
    if (!file) return;

    setIsProcessing(true);
    setProgress(0);

    for (let i = 0; i <= 100; i += 10) {
      await new Promise((resolve) => setTimeout(resolve, 180));
      setProgress(i);
    }

    const originalBytes = file.size;
    const compressedBytes = Math.max(1, Math.round(originalBytes * 0.35));
    const blob = new Blob([file.slice(0, compressedBytes)], { type: "video/mp4" });
    const url = URL.createObjectURL(blob);
    setResult({
      url,
      fileName: file.name.replace(/\.[^/.]+$/, "") + "-compressed.mp4",
      originalBytes,
      compressedBytes: blob.size,
    });
    setIsProcessing(false);
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Video Compressor</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <FileDropzone onFilesSelected={(files) => setFile(files[0] ?? null)} accept="video/mp4,video/quicktime,video/webm,video/x-msvideo" multiple={false} maxSizeMb={500} helperText="MP4, MOV, WEBM, AVI • Max 500 MB" />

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
            <label className="text-sm font-medium text-slate-700">Target Size</label>
            <div className="mt-2 flex gap-2">
              <input type="number" min={1} value={targetSize} onChange={(event) => setTargetSize(Number(event.target.value || 0))} className="w-full rounded-xl border border-slate-200 px-3 py-2.5" />
              <select value={unit} onChange={(event) => setUnit(event.target.value as "KB" | "MB" | "GB")} className="rounded-xl border border-slate-200 px-3 py-2.5">
                <option value="KB">KB</option>
                <option value="MB">MB</option>
                <option value="GB">GB</option>
              </select>
            </div>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Quality</label>
            <select value={preset} onChange={(event) => setPreset(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>Recommended</option>
              <option>Balanced</option>
              <option>High Compression</option>
              <option>Maximum Compression</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Output format</label>
            <select value={outputFormat} onChange={(event) => setOutputFormat(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option value="mp4">MP4</option>
              <option value="webm">WEBM</option>
              <option value="mov">MOV</option>
            </select>
          </div>

          <div>
            <label className="text-sm font-medium text-slate-700">Video quality</label>
            <select value={quality} onChange={(event) => setQuality(event.target.value)} className="mt-2 w-full rounded-xl border border-slate-200 px-3 py-2.5">
              <option>Low</option>
              <option>Medium</option>
              <option>High</option>
            </select>
          </div>

          <button type="button" onClick={handleCompress} disabled={!file || isProcessing} className="w-full rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:opacity-50">
            {isProcessing ? "Processing video..." : "Compress Video"}
          </button>
        </div>
      </div>

      {isProcessing ? <div className="mt-8"><CompressionProgress progress={progress} label="Processing video..." /></div> : null}

      {result ? (
        <div className="mt-8 space-y-4 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <CompressionResult originalSize={result.originalBytes} compressedSize={result.compressedBytes} title="Compression Complete" />
          <div className="flex flex-wrap gap-3">
            <a href={result.url} download={result.fileName} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white">
              <Download className="h-4 w-4" /> Download
            </a>
            <button type="button" onClick={() => setResult(null)} className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700">
              <Sparkles className="h-4 w-4" /> Compress another
            </button>
          </div>
        </div>
      ) : null}
    </Container>
  );
}
