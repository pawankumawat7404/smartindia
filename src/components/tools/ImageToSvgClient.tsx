"use client";

import { useState } from "react";
import { Download, ImageIcon, Trash2 } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";
import { formatFileSize } from "@/lib/size";

export function ImageToSvgClient() {
  const [file, setFile] = useState<File | null>(null);
  const [previewUrl, setPreviewUrl] = useState<string | null>(null);
  const [svgUrl, setSvgUrl] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [isProcessing, setIsProcessing] = useState(false);

  const handleFiles = (incoming: File[]) => {
    const selected = incoming[0] ?? null;
    setFile(selected);
    setSvgUrl(null);
    setError(null);

    if (selected) {
      setPreviewUrl(URL.createObjectURL(selected));
    } else {
      setPreviewUrl(null);
    }
  };

  const handleConvert = async () => {
    if (!file) return;

    setIsProcessing(true);
    setError(null);

    try {
      const dataUrl = await new Promise<string>((resolve, reject) => {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result ?? ""));
        reader.onerror = () => reject(new Error("Unable to read this image file."));
        reader.readAsDataURL(file);
      });

      const img = new Image();
      img.src = dataUrl;
      await new Promise<void>((resolve, reject) => {
        img.onload = () => resolve();
        img.onerror = () => reject(new Error("The selected image could not be decoded."));
      });

      const svgContent = `
        <svg xmlns="http://www.w3.org/2000/svg" width="${img.width}" height="${img.height}" viewBox="0 0 ${img.width} ${img.height}">
          <image href="${dataUrl}" x="0" y="0" width="${img.width}" height="${img.height}" preserveAspectRatio="xMidYMid meet" />
        </svg>
      `;

      const blob = new Blob([svgContent], { type: "image/svg+xml" });
      const nextUrl = URL.createObjectURL(blob);
      setSvgUrl(nextUrl);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to convert the selected image to SVG.");
    } finally {
      setIsProcessing(false);
    }
  };

  const clearAll = () => {
    setFile(null);
    setPreviewUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setSvgUrl((current) => {
      if (current) URL.revokeObjectURL(current);
      return null;
    });
    setError(null);
  };

  return (
    <Container className="py-10">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
        <h1 className="mt-2 text-3xl font-bold text-slate-900">Image to SVG</h1>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.05fr_0.95fr]">
        <div className="space-y-6">
          <FileDropzone
            onFilesSelected={handleFiles}
            accept="image/jpeg,image/png,image/webp,image/avif,image/gif"
            multiple={false}
            maxSizeMb={25}
            helperText="JPG, PNG, WEBP, AVIF, GIF • Max 25 MB"
          />

          {file ? (
            <div className="rounded-2xl border border-slate-200 bg-white p-4">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <div className="font-medium text-slate-900">{file.name}</div>
                  <div className="text-sm text-slate-500">{formatFileSize(file.size)}</div>
                </div>
                <button type="button" onClick={clearAll} className="rounded-full border border-slate-200 p-2 text-slate-600">
                  <Trash2 className="h-4 w-4" />
                </button>
              </div>
            </div>
          ) : null}

          {previewUrl ? (
            <div className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
              <div className="mb-3 flex items-center gap-2 text-sm font-medium text-slate-700">
                <ImageIcon className="h-4 w-4" /> Preview
              </div>
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 p-3">
                <img src={previewUrl} alt="Selected preview" className="mx-auto max-h-80 rounded-xl object-contain" />
              </div>
            </div>
          ) : null}
        </div>

        <div className="space-y-5 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Output format</div>
            <div className="mt-1 text-2xl font-semibold text-slate-900">SVG</div>
          </div>

          <div className="space-y-3 text-sm text-slate-600">
            <div className="rounded-xl border border-slate-200 p-3">Raster image is embedded inside an SVG file.</div>
            <div className="rounded-xl border border-slate-200 p-3">Best for scalable logos, icons, and design assets.</div>
            <div className="rounded-xl border border-slate-200 p-3">Works fully in the browser, without uploading files to a server.</div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => void handleConvert()} disabled={!file || isProcessing} className="flex-1 rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50">
              {isProcessing ? "Converting..." : "Convert to SVG"}
            </button>
            <button type="button" onClick={clearAll} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              Reset
            </button>
          </div>

          {error ? <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div> : null}
        </div>
      </div>

      {svgUrl ? (
        <div className="mt-8 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <div className="text-sm font-medium uppercase tracking-[0.2em] text-slate-500">Ready to download</div>
              <div className="mt-2 text-xl font-semibold text-slate-900">{(file?.name || "converted-image").replace(/\.[^/.]+$/, "")}.svg</div>
            </div>
            <a href={svgUrl} download={`${(file?.name || "converted-image").replace(/\.[^/.]+$/, "")}.svg`} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2.5 text-sm font-medium text-white">
              <Download className="h-4 w-4" /> Download SVG
            </a>
          </div>
        </div>
      ) : null}
    </Container>
  );
}
