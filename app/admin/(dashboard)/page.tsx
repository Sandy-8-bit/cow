import { createClient } from "@/lib/supabase/server";
import AdminGalleryManager from "@/app/components/admin/AdminGalleryManager";

const BUCKET = "gallery";
const FOLDER = "public";

export default async function AdminPage() {
  const supabase = await createClient();

  const { data: files, error } = await supabase.storage.from(BUCKET).list(FOLDER, {
    limit: 1000,
    sortBy: { column: "created_at", order: "desc" },
  });

  const images =
    files
      ?.filter((f) => f.name !== ".emptyFolderPlaceholder")
      .map((f) => ({
        name: f.name,
        path: `${FOLDER}/${f.name}`,
        url: supabase.storage.from(BUCKET).getPublicUrl(`${FOLDER}/${f.name}`).data.publicUrl,
      })) ?? [];

  return <AdminGalleryManager initialImages={images} loadError={!!error} />;
}
