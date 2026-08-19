"use client";

import { useMemo, useState } from "react";
import { ArrowDownToLine, Trash2, X } from "lucide-react";
import JSZip from "jszip";
import { Container } from "@/components/layout/Container";
import { FileDropzone } from "@/components/file/FileDropzone";
import { TargetSizeInput } from "@/components/compression/TargetSizeInput";
import { CompressionSettings } from "@/components/compression/CompressionSettings";
import { CompressionResult } from "@/components/compression/CompressionResult";
import { DownloadButton } from "@/components/file/DownloadButton";
import { formatFileSize, parseFileSize } from "@/lib/size";
import { BrowserImageCompressor } from "@/features/image-compressor/services/compressor";
import type { ImageCompressionForm } from "@/features/image-compressor/types";
import { urlsToFiles } from "@/lib/media";

export function ImageCompressorClient() {
  const [files, setFiles] = useState<File[]>([]);
  const [settings, setSettings] = useState<ImageCompressionForm>({
    targetSize: 2,
    unit: "MB",
    quality: 0.72,
    format: "image/webp",
  });
  const [results, setResults] = useState<Array<{ id: string; file: File; result?: { url: string; fileName: string; compressedBytes: number; originalBytes: number } }>>([]);
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const compressor = useMemo(() => new BrowserImageCompressor(), []);

  const handleFiles = (incoming: File[]) => {
    const nextFiles = [...files, ...incoming].filter(
      (file, index, array) => array.findIndex((item) => item.name === file.name && item.size === file.size) === index,
    );
    setFiles(nextFiles);
    setError(null);
  };

  const handleCompress = async () => {
    if (!files.length) {
      setError("Please upload at least one image.");
      return;
    }

    setIsProcessing(true);
    setError(null);

    try {
      const mapped = await Promise.all(
        files.map(async (file) => {
          const output = await compressor.compress(file, {
            targetSize: settings.targetSize,
            unit: settings.unit,
            quality: settings.quality,
            format: settings.format,
          });

          return {
            id: crypto.randomUUID(),
            file,
            result: {
              url: output.url ?? "",
              fileName: output.fileName,
              compressedBytes: output.compressedBytes,
              originalBytes: output.originalBytes,
            },
          };
        }),
      );

      setResults(mapped);
    } catch (e) {
      setError(e instanceof Error ? e.message : "Unable to process the uploaded image(s).")
    } finally {
      setIsProcessing(false);
    }
  };

  const handleDownloadAll = async () => {
    if (!results.length) return;
    const zip = new JSZip();

    for (const item of results) {
      if (item.result) {
        const response = await fetch(item.result.url);
        const blob = await response.blob();
        zip.file(item.result.fileName, blob);
      }
    }

    const output = await zip.generateAsync({ type: "blob" });
    const url = URL.createObjectURL(output);
    const link = document.createElement("a");
    link.href = url;
    link.download = "compressed-images.zip";
    link.click();
    URL.revokeObjectURL(url);
  };

  const estimatedSize = useMemo(() => parseFileSize(settings.targetSize, settings.unit), [settings.targetSize, settings.unit]);

  return (
    <Container className="py-10">
      <div className="mb-8 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
        <div>
          <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">Tool</p>
          <h1 className="mt-2 text-3xl font-bold text-slate-900">Image Compressor</h1>
        </div>
        <div className="rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-600">
          Your files are processed securely and temporary files are automatically removed.
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
        <div className="space-y-6">
          <FileDropzone
            onFilesSelected={handleFiles}
            accept="image/jpeg,image/png,image/webp,image/avif"
            multiple
            maxSizeMb={20}
            helperText="JPG, PNG, WEBP, AVIF • Max 20 MB"
            onSelectFromLibrary={async (urls) => {
              try {
                const filesFromUrls = await urlsToFiles(urls);
                handleFiles(filesFromUrls);
              } catch (err) {
                console.error("Failed to import selected media", err);
              }
            }}
          />

          {files.length ? (
            <div className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4">
              {files.map((file) => (
                <div key={`${file.name}-${file.size}`} className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 px-3 py-2">
                  <div>
                    <div className="font-medium text-slate-900">{file.name}</div>
                    <div className="text-xs text-slate-500">{formatFileSize(file.size)}</div>
                  </div>
                  <button
                    type="button"
                    onClick={() => setFiles((value) => value.filter((item) => item.name !== file.name || item.size !== file.size))}
                    className="rounded-full border border-slate-200 p-2 text-slate-600 hover:bg-slate-100"
                    aria-label={`Remove ${file.name}`}
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="space-y-6 rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
          <TargetSizeInput
            value={settings.targetSize}
            unit={settings.unit}
            onValueChange={(value) => setSettings((prev) => ({ ...prev, targetSize: value }))}
            onUnitChange={(unit) => setSettings((prev) => ({ ...prev, unit }))}
            maxBytes={estimatedSize}
          />

          <CompressionSettings
            quality={settings.quality}
            onQualityChange={(quality) => setSettings((prev) => ({ ...prev, quality }))}
            format={settings.format}
            onFormatChange={(format) => setSettings((prev) => ({ ...prev, format }))}
          />

          <div className="rounded-2xl bg-slate-50 p-4">
            <div className="text-sm text-slate-600">Estimated output</div>
            <div className="mt-1 text-2xl font-semibold text-slate-900">~{formatFileSize(estimatedSize)}</div>
            <div className="mt-2 text-sm text-slate-500">Compression target based on selected size</div>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleCompress}
              disabled={isProcessing || !files.length}
              className="flex-1 rounded-full bg-slate-900 px-4 py-3 text-sm font-medium text-white disabled:cursor-not-allowed disabled:opacity-50"
            >
              {isProcessing ? "Processing..." : "Compress Image"}
            </button>
            <button type="button" onClick={() => setFiles([])} className="rounded-full border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-700">
              Clear all
            </button>
          </div>

          {error ? <div className="rounded-2xl border border-red-200 bg-red-50 p-3 text-sm text-red-600">{error}</div> : null}
        </div>
      </div>

      <div className="mt-8 space-y-5">
        {results.map((item) => (
          <div key={item.id} className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm">
            <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <div className="font-semibold text-slate-900">{item.file.name}</div>
                <div className="text-sm text-slate-500">Original {formatFileSize(item.file.size)}</div>
              </div>
              {item.result ? (
                <div className="flex flex-wrap gap-3">
                  <DownloadButton
                    label="Download"
                    onClick={() => {
                      const link = document.createElement("a");
                      link.href = item.result!.url;
                      link.download = item.result!.fileName;
                      link.click();
                    }}
                  />
                  <button
                    type="button"
                    className="inline-flex items-center justify-center rounded-full border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-700"
                    onClick={() => setResults((value) => value.filter((current) => current.id !== item.id))}
                  >
                    <Trash2 className="mr-2 h-4 w-4" /> Remove
                  </button>
                </div>
              ) : null}
            </div>
            {item.result ? (
              <div className="mt-4">
                <CompressionResult originalSize={item.result.originalBytes} compressedSize={item.result.compressedBytes} title="Compression Complete" />
              </div>
            ) : null}
          </div>
        ))}

        {results.length > 1 ? (
          <div className="flex justify-end">
            <button type="button" onClick={handleDownloadAll} className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white">
              <ArrowDownToLine className="h-4 w-4" /> Download all
            </button>
          </div>
        ) : null}
      </div>
    </Container>
  );
}
