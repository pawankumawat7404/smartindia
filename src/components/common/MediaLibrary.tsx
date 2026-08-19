"use client";

import { useEffect, useState } from "react";

interface MediaItem {
  name: string;
  url: string;
}

interface MediaLibraryProps {
  open: boolean;
  onClose: () => void;
  onSelect: (urls: string[]) => void;
}

export function MediaLibrary({ open, onClose, onSelect }: MediaLibraryProps) {
  const [items, setItems] = useState<MediaItem[]>([]);
  const [uploading, setUploading] = useState(false);
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (!open) return;
    fetch("/api/media/list")
      .then((r) => r.json())
      .then((data) => setItems(data.items || []))
      .catch(() => setItems([]));
  }, [open]);

  if (!open) return null;

  const handleFile = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      const res = await fetch("/api/media/upload", { method: "POST", body: fd });
      const data = await res.json();
      if (data?.url) {
        setItems((s) => [{ name: file.name, url: data.url }, ...s]);
        setSelected((s) => ({ ...s, [data.url]: true }));
      }
    } catch (err) {
      console.error("upload", err);
    } finally {
      setUploading(false);
    }
  };

  const filtered = items.filter((it) => it.name.toLowerCase().includes(query.toLowerCase()));

  const toggle = (url: string) => setSelected((s) => ({ ...s, [url]: !s[url] }));

  const insertSelected = () => {
    const urls = Object.keys(selected).filter((u) => selected[u]);
    if (urls.length) {
      onSelect(urls);
    }
  };

  const copyToClipboard = async (url: string) => {
    try {
      await navigator.clipboard.writeText(window.location.origin + url);
      // optional feedback could be added
    } catch (err) {
      console.error("copy", err);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-start justify-center p-8">
      <div className="absolute inset-0 bg-black/40" onClick={onClose} />
      <div className="relative z-10 w-full max-w-4xl rounded-lg bg-white p-6 shadow-lg">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-semibold">Media Library</h3>
          <button onClick={onClose} className="text-sm text-slate-600">Close</button>
        </div>

        <div className="mt-4 flex items-center gap-3">
          <label className="rounded bg-slate-100 px-3 py-2 text-sm">
            Upload
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => e.target.files && handleFile(e.target.files[0])}
            />
          </label>
          <input
            placeholder="Search media..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full rounded border px-3 py-2 text-sm"
          />
          <div className="text-sm text-slate-500">{filtered.length} items</div>
        </div>

        <div className="mt-6 grid grid-cols-4 gap-4">
          {filtered.length === 0 ? (
            <div className="col-span-4 text-center text-sm text-slate-500">No media</div>
          ) : (
            filtered.map((it) => (
              <div key={it.url} className="relative">
                <button
                  onClick={() => toggle(it.url)}
                  className={`block w-full overflow-hidden rounded border ${selected[it.url] ? "ring-2 ring-sky-500" : "hover:shadow"}`}
                  title={it.name}
                >
                  <img src={it.url} alt={it.name} className="h-24 w-full object-cover" />
                </button>
                <div className="mt-1 flex items-center justify-between text-xs">
                  <div className="truncate pr-2">{it.name}</div>
                  <div className="flex gap-1">
                    <button
                      onClick={() => copyToClipboard(it.url)}
                      className="text-slate-500 hover:text-slate-700"
                      aria-label="Copy URL"
                    >
                      Copy
                    </button>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <div className="text-sm text-slate-600">Tip: select multiple images then Insert</div>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setSelected({})}
              className="rounded border px-3 py-2 text-sm text-slate-700 hover:bg-slate-50"
            >
              Clear
            </button>
            <button
              onClick={insertSelected}
              className="rounded bg-slate-900 px-4 py-2 text-sm text-white hover:bg-slate-700"
            >
              Insert Selected
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default MediaLibrary;
