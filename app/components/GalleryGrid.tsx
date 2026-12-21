"use client";
import { useEffect, useRef, useState } from "react";
import { ChevronLeft, ChevronRight, ImageOff, X, ZoomIn } from "lucide-react";
import styles from "./GalleryGrid.module.css";
type GalleryImage = { name: string; url: string };
export default function GalleryGrid({ images, unavailable = false }: { images: GalleryImage[]; unavailable?: boolean }) {
  const track = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [failed, setFailed] = useState<string[]>([]);
  useEffect(() => { const modal = dialog.current; if (selected !== null && modal && !modal.open) modal.showModal(); }, [selected]);
  function scroll(direction: number) { const element = track.current; if (element) element.scrollBy({ left: direction * ((element.querySelector<HTMLElement>("[data-gallery-card]")?.offsetWidth ?? 320) + 16), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "instant" : "smooth" }); }
  function change(direction: number) { setSelected(current => current === null ? current : (current + direction + images.length) % images.length); }
  function close() { dialog.current?.close(); setSelected(null); }
  return <div className={styles.gallery}>{images.length ? <>
    <div className={styles.toolbar}><p>Swipe to explore <span aria-hidden="true"> / </span> Select a photo to view</p><div><button type="button" aria-label="Scroll gallery left" onClick={() => scroll(-1)}><ChevronLeft size={19}/></button><button type="button" aria-label="Scroll gallery right" onClick={() => scroll(1)}><ChevronRight size={19}/></button></div></div>
    <div className={styles.track} ref={track} tabIndex={0} aria-label="Photo gallery, scroll horizontally">{images.map((image, index) => <button data-gallery-card type="button" key={image.name} className={styles.card} onClick={() => setSelected(index)} aria-label={`View photo ${index + 1} of ${images.length}`}>
      {failed.includes(image.name) ? <span className={styles.imageError}><ImageOff size={28}/>Photo unavailable</span> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={image.url} alt={`A moment at the sanctuary, photo ${index + 1}`} onError={() => setFailed(previous => [...previous, image.name])}/>}<span className={styles.zoom}><ZoomIn size={18}/></span><span className={styles.counter}>{String(index + 1).padStart(2, "0")}</span>
    </button>)}</div>
    <dialog ref={dialog} className={styles.dialog} aria-label="Photo viewer" onClose={() => setSelected(null)} onKeyDown={event => { if (event.key === "ArrowLeft") change(-1); if (event.key === "ArrowRight") change(1); }} onClick={event => { if (event.target === dialog.current) close(); }}><button className={styles.close} type="button" onClick={close} aria-label="Close photo viewer"><X size={23}/></button>
      {selected !== null && <div className={styles.viewer}>{images.length > 1 && <button type="button" onClick={() => change(-1)} aria-label="Previous photo"><ChevronLeft/></button>}{failed.includes(images[selected].name) ? <span className={styles.viewerError}>Photo unavailable</span> : /* eslint-disable-next-line @next/next/no-img-element */ <img src={images[selected].url} alt={`A moment at the sanctuary, photo ${selected + 1}`} onError={() => setFailed(previous => [...previous, images[selected].name])}/>}{images.length > 1 && <button type="button" onClick={() => change(1)} aria-label="Next photo"><ChevronRight/></button>}<span className={styles.viewerCount}>{selected + 1} / {images.length}</span></div>}
    </dialog>
  </> : <div className={styles.empty}><ImageOff size={32} strokeWidth={1.4}/><strong>{unavailable ? "Photos are temporarily unavailable" : "No photos uploaded yet"}</strong><span>{unavailable ? "Please try again later." : "New moments from the sanctuary will appear here."}</span></div>}</div>;
}

