"use client";

import { useEffect, useRef, useState } from "react";
import { Copy, Check, Search, Trash2, Upload, Loader2 } from "lucide-react";
import { apiFetch } from "@/lib/api";
import type { MediaRecord } from "@/lib/admin-types";

const CATEGORIES = ["all", "branding", "hero", "services", "projects", "sections", "general"];

export function MediaLibraryModule() {
  const [items, setItems] = useState<MediaRecord[]>([]);
  const [loading, setLoading] = useState(true);
  const [uploading, setUploading] = useState(false);
  const [category, setCategory] = useState("all");
  const [uploadCat, setUploadCat] = useState("general");
  const [search, setSearch] = useState("");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  const load = async () => {
    setLoading(true);
    try {
      const qs = new URLSearchParams();
      if (category !== "all") qs.set("category", category);
      if (search.trim()) qs.set("q", search.trim());
      setItems(await apiFetch<MediaRecord[]>(`/api/admin/media?${qs.toString()}`, {}, true));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    let active = true;
    const qs = new URLSearchParams();
    if (category !== "all") qs.set("category", category);
    apiFetch<MediaRecord[]>(`/api/admin/media?${qs.toString()}`, {}, true)
      .then((data) => {
        if (active) setItems(data);
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [category]);

  const handleUpload = async (file: File) => {
    setUploading(true);
    try {
      const fd = new FormData();
      fd.append("file", file);
      fd.append("category", uploadCat);
      fd.append("altText", file.name);
      await apiFetch("/api/admin/media/upload", { method: "POST", body: fd }, true);
      await load();
    } catch (err) {
      alert(err instanceof Error ? err.message : "Upload failed");
    } finally {
      setUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  };

  const handleDelete = async (id: string) => {
    if (!confirm("Delete this media asset?")) return;
    await apiFetch(`/api/admin/media/${id}`, { method: "DELETE" }, true);
    await load();
  };

  const copyUrl = (id: string, url: string) => {
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 1500);
  };

  return (
    <div className="space-y-5">
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 rounded-2xl bg-white p-4 sm:p-5 border border-slate-200/80 shadow-sm">
        <div className="flex flex-wrap items-center gap-2">
          <div className="relative min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && load()}
              placeholder="Search media..."
              className="w-full rounded-xl border border-slate-200 pl-9 pr-3 py-2 text-sm"
            />
          </div>
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm capitalize"
          >
            {CATEGORIES.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <select
            value={uploadCat}
            onChange={(e) => setUploadCat(e.target.value)}
            className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm capitalize"
          >
            {CATEGORIES.filter((c) => c !== "all").map((c) => (
              <option key={c} value={c}>
                Folder: {c}
              </option>
            ))}
          </select>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="hidden"
            onChange={(e) => {
              const f = e.target.files?.[0];
              if (f) handleUpload(f);
            }}
          />
          <button
            type="button"
            disabled={uploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-xl bg-[#002B45] px-4 py-2 text-sm font-bold text-white hover:bg-[#0a3d5c] disabled:opacity-60 cursor-pointer"
          >
            {uploading ? <Loader2 className="h-4 w-4 animate-spin text-[#00D5E5]" /> : <Upload className="h-4 w-4 text-[#00D5E5]" />}
            Upload Image
          </button>
        </div>
      </div>

      {loading ? (
        <div className="text-center py-12 text-slate-400">Loading media library...</div>
      ) : items.length === 0 ? (
        <div className="text-center py-12 rounded-2xl bg-white border border-slate-200 text-slate-400">
          No images found in this category.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {items.map((item) => (
            <div
              key={item.id}
              className="group rounded-2xl bg-white border border-slate-200 overflow-hidden shadow-sm hover:shadow-md transition-all"
            >
              <div className="relative h-40 bg-slate-100 overflow-hidden">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={item.url}
                  alt={item.altText || item.originalName}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-2.5 left-2.5 rounded-full bg-[#002B45]/85 px-2.5 py-0.5 text-[10px] font-bold uppercase text-white">
                  {item.category}
                </span>
              </div>
              <div className="p-3.5 space-y-2.5">
                <p className="text-xs font-semibold text-[#002B45] truncate">
                  {item.originalName}
                </p>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => copyUrl(item.id, item.url)}
                    className="flex-1 inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#f4f7f9] px-2.5 py-1.5 text-xs font-semibold text-[#002B45] hover:bg-[#00D5E5]/25 cursor-pointer"
                  >
                    {copiedId === item.id ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-emerald-600" /> Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" /> Copy URL
                      </>
                    )}
                  </button>
                  <button
                    type="button"
                    onClick={() => handleDelete(item.id)}
                    aria-label="Delete media"
                    className="inline-flex rounded-lg p-1.5 text-slate-400 hover:bg-red-50 hover:text-red-600 cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
