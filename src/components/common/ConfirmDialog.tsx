export function ConfirmDialog({ open, title, description, confirmText = "Confirm", cancelText = "Cancel", onConfirm, onCancel }: { open: boolean; title: string; description: string; confirmText?: string; cancelText?: string; onConfirm: () => void; onCancel: () => void; }) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/50 p-4">
      <div className="w-full max-w-md rounded-2xl bg-white p-6 shadow-xl">
        <h3 className="text-lg font-semibold text-slate-900">{title}</h3>
        <p className="mt-2 text-sm text-slate-600">{description}</p>
        <div className="mt-6 flex justify-end gap-3">
          <button type="button" onClick={onCancel} className="rounded-full border border-slate-300 px-4 py-2 text-sm font-medium text-slate-700">{cancelText}</button>
          <button type="button" onClick={onConfirm} className="rounded-full bg-slate-900 px-4 py-2 text-sm font-medium text-white">{confirmText}</button>
        </div>
      </div>
    </div>
  );
}
