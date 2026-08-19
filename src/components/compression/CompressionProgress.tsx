import { ProgressBar } from "@/components/common/ProgressBar";

export function CompressionProgress({ progress, label }: { progress: number; label?: string }) {
  return (
    <div className="space-y-4 rounded-2xl border border-slate-200 bg-slate-50 p-4">
      <div className="text-sm font-medium text-slate-700">{label ?? "Processing file..."}</div>
      <ProgressBar value={progress} label="" />
      <div className="text-xs text-slate-500">Please don&apos;t close this window.</div>
    </div>
  );
}
