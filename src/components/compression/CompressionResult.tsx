import { formatFileSize, calculateCompressionPercentage } from "@/lib/size";

export function CompressionResult({ originalSize, compressedSize, title }: { originalSize: number; compressedSize: number; title?: string }) {
  const reduced = calculateCompressionPercentage(originalSize, compressedSize);

  return (
    <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
      <div className="text-sm font-medium uppercase tracking-[0.16em] text-emerald-700">{title ?? "Compression complete"}</div>
      <div className="mt-4 grid gap-3 sm:grid-cols-3">
        <div>
          <div className="text-xs text-emerald-700">Original</div>
          <div className="text-lg font-semibold text-slate-900">{formatFileSize(originalSize)}</div>
        </div>
        <div>
          <div className="text-xs text-emerald-700">Compressed</div>
          <div className="text-lg font-semibold text-slate-900">{formatFileSize(compressedSize)}</div>
        </div>
        <div>
          <div className="text-xs text-emerald-700">Reduced</div>
          <div className="text-lg font-semibold text-slate-900">{reduced.toFixed(1)}%</div>
        </div>
      </div>
    </div>
  );
}
