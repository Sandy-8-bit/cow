"use client";
import { useRef, useState } from "react";
import { ImagePlus, Images, Trash2 } from "lucide-react";
import { createClient } from "@/lib/supabase/client";
import styles from "./AdminGalleryManager.module.css";
type GalleryImage = { name: string; path: string; url: string };
const BUCKET = "gallery";
export default function AdminGalleryManager({ initialImages, loadError = false }: { initialImages: GalleryImage[]; loadError?: boolean }) {
  const [images, setImages] = useState(initialImages);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<string | null>(loadError ? "Could not load gallery photos. Refresh the page to try again." : null);
  const [deletingPath, setDeletingPath] = useState<string | null>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  async function handleUpload(event: React.ChangeEvent<HTMLInputElement>) {
    const files = Array.from(event.target.files ?? []);
    if (!files.length) return;
    setUploading(true); setError(null);
    const supabase = createClient();
    const failed: string[] = [];
    for (const file of files) {
      if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 10 * 1024 * 1024) { failed.push(file.name); continue; }
      const extension = file.type === 'image/jpeg' ? 'jpg' : file.type === 'image/png' ? 'png' : 'webp';
      const name = `${crypto.randomUUID()}.${extension}`;
      const path = `public/${name}`;
      try {
        const { error: uploadError } = await supabase.storage.from(BUCKET).upload(path, file, { cacheControl: "3600", upsert: false });
        if (uploadError) { failed.push(file.name); continue; }
        const { data } = supabase.storage.from(BUCKET).getPublicUrl(path);
        setImages(previous => [{ name, path, url: data.publicUrl }, ...previous]);
      } catch { failed.push(file.name); }
    }
    if (failed.length) setError(`Could not upload: ${failed.join(", ")}. Use JPG, PNG or WebP files under 10 MB and check your storage permissions.`);
    setUploading(false); if (inputRef.current) inputRef.current.value = "";
  }
  async function handleDelete(image: GalleryImage) {
    if (!window.confirm("Delete this photo from the public gallery?")) return;
    setDeletingPath(image.path); setError(null);
    try {
      const { error: deleteError } = await createClient().storage.from(BUCKET).remove([image.path]);
      if (deleteError) throw deleteError;
      setImages(previous => previous.filter(item => item.path !== image.path));
    } catch { setError("Could not delete the photo. Check your connection and storage permissions, then try again."); }
    finally { setDeletingPath(null); }
  }
  return <div className={styles.container}><div className={styles.header}><div><span className={styles.eyebrow}>YOUR SANCTUARY, IN PICTURES</span><h1>Manage your gallery</h1><p>Add the moments you want to share. Changes appear on the website.</p></div><a href="/#gallery">View public gallery ↗</a></div>
    <div className={styles.upload}><span className={styles.uploadIcon}><ImagePlus size={27}/></span><div><h2>Add photos</h2><p>Choose one or more JPG, PNG or WebP images, up to 10 MB each.</p></div><label className={styles.uploadButton}>{uploading ? "Uploading…" : "Choose photos"}<input ref={inputRef} type="file" accept="image/png,image/jpeg,image/webp" multiple onChange={handleUpload} disabled={uploading}/></label></div>
    {error && <p className={styles.error} role="alert">{error}</p>}
    <div className={styles.library}><div><h2>Photo library</h2><p>{images.length} {images.length === 1 ? "photo" : "photos"}</p></div></div>
    {images.length ? <div className={styles.grid}>{images.map(image => <div key={image.path} className={styles.card}>{/* eslint-disable-next-line @next/next/no-img-element */}<img src={image.url} alt="Gallery photo"/><button type="button" aria-label="Delete photo" onClick={() => handleDelete(image)} disabled={deletingPath !== null}><Trash2 size={16}/>{deletingPath === image.path ? "Deleting…" : "Delete"}</button></div>)}</div> : !loadError && <div className={styles.empty}><Images size={30}/><strong>No photos uploaded yet</strong><span>Choose photos above to add them to your gallery.</span></div>}
  </div>;
}
