import { createClient } from "@/lib/supabase/server";
import GalleryGrid from "./GalleryGrid";
import { fraunces, karla, spaceMono } from "@/lib/fonts";

const HIDE = "#6B4A32";
const CLAY = "#B5652D";
const TURMERIC = "#E8A33D";
const INK = "#2E241C";
const CREAM = "#F7EFDD";

const BUCKET = "gallery";
const FOLDER = "public";

export default async function Gallery() {
  const supabase = await createClient();

  const { data: files } = await supabase.storage.from(BUCKET).list(FOLDER, {
    sortBy: { column: "created_at", order: "desc" },
  });

  const images =
    files
      ?.filter((f) => f.name !== ".emptyFolderPlaceholder")
      .map((f) => ({
        name: f.name,
        url: supabase.storage.from(BUCKET).getPublicUrl(`${FOLDER}/${f.name}`).data.publicUrl,
      })) ?? [];

  return (
    <section
      className={`${fraunces.variable} ${karla.variable} ${spaceMono.variable} py-24 sm:py-28`}
      style={{ backgroundColor: CREAM }}
    >
      <div className="mx-auto max-w-7xl px-5 text-center sm:px-8 lg:px-16">
        <div
          className="inline-flex items-center gap-2 rounded-full border px-4 py-1.5 font-mono text-xs uppercase tracking-[0.2em]"
          style={{ borderColor: `${HIDE}33`, color: HIDE }}
        >
          <span aria-hidden style={{ color: TURMERIC }}>●</span> From the Shelter
        </div>
        <h2
          className="mt-6 font-display text-[clamp(1.75rem,3vw+1rem,3rem)] font-semibold leading-[1.05]"
          style={{ color: HIDE }}
        >
          Faces of Virundhavan
        </h2>
        <p className="mx-auto mt-4 max-w-xl font-body text-base leading-relaxed sm:text-lg" style={{ color: INK }}>
          A glimpse of the cows in our care, and the daily life of the shelter.
        </p>
      </div>

      {images.length > 0 ? (
        <GalleryGrid images={images} />
      ) : (
        <p className="mt-12 text-center font-body text-sm" style={{ color: `${INK}99` }}>
          Photos coming soon.
        </p>
      )}
    </section>
  );
}