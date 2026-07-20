"use client";

import { useRef, useState } from "react";
import { createClient } from "@/lib/supabase/client";

const HIDE = "#6B4A32";
const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const INK = "#2E241C";
const MILK = "#FFFBF2";

type GalleryImage = { name: string; path: string; url: string };

const BUCKET = "gallery";
const FOLDER = "public";

export default function AdminGalleryManager({
  initialImages,
}: {
  initialImages: GalleryImage[];
}) {
  const [images, setImages] = useState(initialImages);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [deletingPath, setDeletingPath] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  async function handleUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;

    setUploading(true);
    setError(null);

    const supabase = createClient();
    const ext = file.name.split(".").pop();
    const filename = `${crypto.randomUUID()}.${ext}`;
    const path = `${FOLDER}/${filename}`;

    const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, {
      cacheControl: "3600",
      upsert: false,
    });

    setUploading(false);
    if (fileInputRef.current) fileInputRef.current.value = "";

    if (uploadError) {
      setError("Upload failed. Try a different file.");
      return;
    }

    const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
    setImages((prev) => [{ name: filename, path, url: data.publicUrl }, ...prev]);
  }

  async function handleDelete(image: GalleryImage) {
    setDeletingPath(image.path);
    setError(null);

    const supabase = createClient();
    const { error: deleteError } = await supabase.storage.from(BUCKET).remove([image.path]);

    setDeletingPath(null);

    if (deleteError) {
      setError("Delete failed. Try again.");
      return;
    }

    setImages((prev) => prev.filter((img) => img.path !== image.path));
  }

  return (
    <div className="mx-auto max-w-6xl">
      <div className="flex items-center justify-between rounded-sm p-6" style={{ backgroundColor: MILK }}>
        <div>
          <p className="font-display text-base font-semibold" style={{ color: HIDE }}>
            Upload a photo
          </p>
          <p className="mt-1 font-body text-sm" style={{ color: `${INK}99` }}>
            JPG or PNG, shown on the public gallery immediately.
          </p>
        </div>
        <label
          className="cursor-pointer rounded-sm px-5 py-2.5 font-body font-semibold transition-opacity"
          style={{ backgroundColor: TURMERIC, color: INK, opacity: uploading ? 0.6 : 1 }}
        >
          {uploading ? "Uploading…" : "Choose File"}
          <input
            ref={fileInputRef}
            type="file"
            accept="image/png, image/jpeg, image/webp"
            className="hidden"
            onChange={handleUpload}
            disabled={uploading}
          />
        </label>
      </div>

      {error && (
        <p className="mt-4 font-body text-sm" style={{ color: "#B3261E" }}>
          {error}
        </p>
      )}

      <div className="mt-8 grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {images.map((image) => (
          <div key={image.path} className="group relative aspect-square overflow-hidden rounded-sm">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={image.url} alt="" className="h-full w-full object-cover" />
            <button
              onClick={() => handleDelete(image)}
              disabled={deletingPath === image.path}
              className="absolute right-2 top-2 rounded-sm px-3 py-1.5 font-body text-xs font-semibold opacity-0 transition-opacity group-hover:opacity-100 disabled:opacity-60"
              style={{ backgroundColor: `${INK}E6`, color: MILK }}
            >
              {deletingPath === image.path ? "Deleting…" : "Delete"}
            </button>
          </div>
        ))}
        {images.length === 0 && (
          <p className="col-span-full font-body text-sm" style={{ color: `${INK}99` }}>
            No photos yet — upload one above.
          </p>
        )}
      </div>
    </div>
  );
}