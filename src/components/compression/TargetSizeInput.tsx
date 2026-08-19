import { formatFileSize, parseFileSize } from "@/lib/size";
import type { SizeUnit } from "@/types/index";

export function TargetSizeInput({
  value,
  unit,
  onValueChange,
  onUnitChange,
  maxBytes,
}: {
  value: number;
  unit: SizeUnit;
  onValueChange: (value: number) => void;
  onUnitChange: (unit: SizeUnit) => void;
  maxBytes?: number;
}) {
  return (
    <div className="space-y-2">
      <label className="text-sm font-medium text-slate-700">Target Size</label>
      <div className="flex gap-2">
        <input
          type="number"
          min={1}
          value={value}
          onChange={(event) => onValueChange(Number(event.target.value || 0))}
          className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none ring-0 transition focus:border-slate-400"
          aria-label="Target size value"
        />
        <select
          value={unit}
          onChange={(event) => onUnitChange(event.target.value as SizeUnit)}
          className="rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-slate-900 outline-none focus:border-slate-400"
          aria-label="Target size unit"
        >
          <option value="KB">KB</option>
          <option value="MB">MB</option>
          <option value="GB">GB</option>
        </select>
      </div>
      {typeof maxBytes === "number" ? (
        <div className="text-xs text-slate-500">Max: {formatFileSize(maxBytes)} • Approx: {formatFileSize(parseFileSize(value, unit))}</div>
      ) : null}
    </div>
  );
}
