"use client";

import { UploadCloud, CheckCircle2, AlertCircle } from "lucide-react";
import { useRef, useState } from "react";
import dynamic from "next/dynamic";
import { cn } from "@/lib/utils";

interface FileDropzoneProps {
  onFilesSelected: (files: File[]) => void;
  accept?: string;
  multiple?: boolean;
  maxSizeMb?: number;
  label?: string;
  helperText?: string;
  onSelectFromLibrary?: (urls: string[]) => void;
}

export function FileDropzone({
  onFilesSelected,
  accept,
  multiple = true,
  maxSizeMb = 20,
  label = "Drag & drop your files",
  helperText,
  onSelectFromLibrary,
}: FileDropzoneProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [showLibrary, setShowLibrary] = useState(false);
  const inputRef = useRef<HTMLInputElement | null>(null);

  const MediaLibrary = dynamic(() => import("@/components/common/MediaLibrary"), { ssr: false });

  const handleFiles = (incoming: File[]) => {
    const filtered = incoming.filter((file) => file.size <= maxSizeMb * 1024 * 1024);
    if (filtered.length === 0) {
      setError(`Files must be under ${maxSizeMb} MB.`);
      setSuccess(false);
      return;
    }

    setSuccess(true);
    setError(null);
    onFilesSelected(filtered);
  };

  const onInputChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    if (event.target.files) {
      handleFiles(Array.from(event.target.files));
    }
  };

  return (
    <div
      className={cn(
        "rounded-3xl border-2 border-dashed p-8 text-center transition-all",
        isDragging ? "border-slate-900 bg-slate-100" : "border-slate-300 bg-slate-50",
        error ? "border-red-300 bg-red-50" : "",
      )}
      onDragOver={(event) => {
        event.preventDefault();
        setIsDragging(true);
      }}
      onDragLeave={() => setIsDragging(false)}
      onDrop={(event) => {
        event.preventDefault();
        setIsDragging(false);
        handleFiles(Array.from(event.dataTransfer.files));
      }}
    >
      <input
        ref={inputRef}
        type="file"
        multiple={multiple}
        accept={accept}
        hidden
        onChange={onInputChange}
      />

      <div className="flex justify-center">
        {success ? <CheckCircle2 className="h-10 w-10 text-emerald-600" /> : <UploadCloud className="h-10 w-10 text-slate-500" />}
      </div>

      <p className="mt-4 text-lg font-semibold text-slate-900">{label}</p>
      <p className="mt-2 text-sm text-slate-500">{helperText ?? `JPG, PNG, WEBP • Max ${maxSizeMb} MB`}</p>

      {error ? (
        <div className="mt-4 flex items-center justify-center gap-2 text-sm text-red-600">
          <AlertCircle className="h-4 w-4" />
          {error}
        </div>
      ) : null}

      <button
        type="button"
        onClick={() => inputRef.current?.click()}
        className="mt-6 inline-flex items-center justify-center rounded-full bg-slate-900 px-5 py-3 text-sm font-medium text-white transition hover:bg-slate-700"
      >
        Browse Files
      </button>
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowLibrary(true)}
          className="inline-flex items-center justify-center rounded-full border px-4 py-2 text-sm text-slate-700 hover:bg-slate-50"
        >
          Choose from Media Library
        </button>
      </div>

      {showLibrary ? (
        // @ts-ignore - dynamic import of client component
        <MediaLibrary
          open={showLibrary}
          onClose={() => setShowLibrary(false)}
          onSelect={(urls: string[]) => {
            setShowLibrary(false);
            if (onSelectFromLibrary) onSelectFromLibrary(urls);
          }}
        />
      ) : null}
    </div>
  );
}
