"use client";

import { useRef, useState } from "react";
import { ImagePlus, Loader2, RefreshCw, Trash2 } from "lucide-react";

/**
 * Image field with Vercel Blob upload, preview, drag and drop, replace,
 * remove, and a paste-URL fallback. The stored value travels in a hidden
 * input, so existing server actions keep reading plain form fields.
 * Uploads go through POST /api/admin/upload, which is admin guarded.
 */

const ACCEPT = "image/png,image/jpeg,image/webp,image/gif,image/avif";
const MAX_BYTES = 8 * 1024 * 1024;

function isBlobUrl(value: string): boolean {
  try {
    return new URL(value).hostname.endsWith(".public.blob.vercel-storage.com");
  } catch {
    return false;
  }
}

export function ImageUploadField({
  name,
  label,
  initialValue,
  hint,
}: {
  name: string;
  label: string;
  initialValue: string;
  hint?: string;
}) {
  const [value, setValue] = useState(initialValue);
  const [progress, setProgress] = useState<number | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [dragging, setDragging] = useState(false);
  const fileRef = useRef<HTMLInputElement>(null);

  const uploading = progress !== null;

  async function deleteBlob(url: string) {
    if (!isBlobUrl(url)) return;
    await fetch("/api/admin/upload", {
      method: "DELETE",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ url }),
    }).catch(() => undefined);
  }

  function upload(file: File) {
    setError(null);
    if (!ACCEPT.split(",").includes(file.type)) {
      setError("Unsupported image type. Allowed: PNG, JPEG, WebP, GIF, AVIF.");
      return;
    }
    if (file.size > MAX_BYTES) {
      setError("Image is too large. Maximum size is 8 MB.");
      return;
    }
    const previous = value;
    const body = new FormData();
    body.append("file", file);
    const xhr = new XMLHttpRequest();
    xhr.open("POST", "/api/admin/upload");
    xhr.upload.onprogress = (event) => {
      if (event.lengthComputable) {
        setProgress(Math.round((event.loaded / event.total) * 100));
      }
    };
    xhr.onload = () => {
      setProgress(null);
      let payload: { url?: string; error?: string } = {};
      try {
        payload = JSON.parse(xhr.responseText) as typeof payload;
      } catch {
        payload = {};
      }
      if (xhr.status >= 200 && xhr.status < 300 && payload.url) {
        setValue(payload.url);
        if (previous && previous !== payload.url) void deleteBlob(previous);
      } else {
        setError(payload.error || "Upload failed (" + xhr.status + ").");
      }
    };
    xhr.onerror = () => {
      setProgress(null);
      setError("Upload failed. Check your connection and try again.");
    };
    setProgress(0);
    xhr.send(body);
  }

  function onPick(files: FileList | null) {
    const file = files?.[0];
    if (file) upload(file);
    if (fileRef.current) fileRef.current.value = "";
  }

  async function remove() {
    const previous = value;
    setValue("");
    setError(null);
    if (previous) await deleteBlob(previous);
  }

  return (
    <div>
      <span className="text-sm font-semibold">{label}</span>
      {hint && <p className="mt-0.5 text-xs text-secondary">{hint}</p>}
      <input type="hidden" name={name} value={value} />
      <div
        onDragOver={(event) => {
          event.preventDefault();
          setDragging(true);
        }}
        onDragLeave={() => setDragging(false)}
        onDrop={(event) => {
          event.preventDefault();
          setDragging(false);
          onPick(event.dataTransfer.files);
        }}
        className={
          "mt-2 rounded-2xl border-2 border-dashed p-4 transition-colors " +
          (dragging ? "border-accent bg-accent/5" : "border-line-strong bg-subtle/60")
        }
      >
        {value ? (
          <div className="flex flex-wrap items-start gap-4">
            {/* Plain img: preview must work for any pasted URL, not only
                hosts whitelisted for next/image. */}
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={value}
              alt={label + " preview"}
              className="h-28 w-44 rounded-xl border border-line bg-white object-cover"
            />
            <div className="min-w-0 flex-1">
              <p className="break-all text-xs text-secondary">{value}</p>
              <div className="mt-3 flex flex-wrap gap-2">
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => fileRef.current?.click()}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-line-strong bg-white px-4 text-sm font-medium disabled:opacity-50"
                >
                  <RefreshCw className="size-4" aria-hidden="true" /> Replace
                </button>
                <button
                  type="button"
                  disabled={uploading}
                  onClick={() => void remove()}
                  className="inline-flex min-h-11 items-center gap-1.5 rounded-full border border-red-300 bg-white px-4 text-sm font-medium text-red-700 disabled:opacity-50"
                >
                  <Trash2 className="size-4" aria-hidden="true" /> Remove
                </button>
              </div>
            </div>
          </div>
        ) : (
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="flex min-h-28 w-full flex-col items-center justify-center gap-2 rounded-xl text-center disabled:opacity-50"
          >
            <ImagePlus className="size-7 text-muted" aria-hidden="true" />
            <span className="text-sm font-medium">
              Drop an image here, or click to upload
            </span>
            <span className="text-xs text-secondary">
              PNG, JPEG, WebP, GIF or AVIF, up to 8 MB. Hosted on Vercel Blob.
            </span>
          </button>
        )}
        {uploading && (
          <div className="mt-4" role="status" aria-live="polite">
            <p className="flex items-center gap-2 text-sm font-medium">
              <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              Uploading {progress}%
            </p>
            <div className="mt-2 h-2 overflow-hidden rounded-full bg-black/10">
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: String(progress) + "%" }}
              />
            </div>
          </div>
        )}
        {error && (
          <p role="alert" className="mt-3 rounded-xl bg-red-50 px-3.5 py-2.5 text-sm text-red-800">
            {error}
          </p>
        )}
      </div>
      <label className="mt-3 block text-xs font-medium text-secondary">
        Or paste an image URL / local path
        <input
          type="text"
          value={value}
          onChange={(event) => setValue(event.target.value)}
          placeholder="https://... or /imgs/..."
          className="mt-1.5 w-full rounded-xl border border-line-strong bg-white px-3.5 py-2.5 text-sm text-ink outline-none focus:border-accent"
        />
      </label>
      <input
        ref={fileRef}
        type="file"
        accept={ACCEPT}
        className="hidden"
        aria-hidden="true"
        tabIndex={-1}
        onChange={(event) => onPick(event.target.files)}
      />
    </div>
  );
}
