export function CompressionSettings({
  quality,
  onQualityChange,
  format,
  onFormatChange,
}: {
  quality: number;
  onQualityChange: (value: number) => void;
  format: "original" | "image/jpeg" | "image/webp" | "image/avif";
  onFormatChange: (value: "original" | "image/jpeg" | "image/webp" | "image/avif") => void;
}) {
  return (
    <div className="space-y-5 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div>
        <label className="text-sm font-medium text-slate-700">Quality</label>
        <input
          type="range"
          min={0.2}
          max={1}
          step={0.05}
          value={quality}
          onChange={(event) => onQualityChange(Number(event.target.value))}
          className="mt-3 w-full accent-slate-900"
          aria-label="Compression quality"
        />
        <div className="mt-1 text-xs text-slate-500">{quality.toFixed(2)} / 1.00</div>
      </div>

      <div>
        <label className="text-sm font-medium text-slate-700">Output format</label>
        <select
          value={format}
          onChange={(event) => onFormatChange(event.target.value as "original" | "image/jpeg" | "image/webp" | "image/avif")}
          className="mt-2 w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
          aria-label="Output image format"
        >
          <option value="original">Original</option>
          <option value="image/jpeg">JPG</option>
          <option value="image/webp">WEBP</option>
          <option value="image/avif">AVIF</option>
        </select>
      </div>
    </div>
  );
}
