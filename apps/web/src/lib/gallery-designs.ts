import type { SupabaseClient } from "@supabase/supabase-js";

export type GalleryDesign = {
  id: number;
  title: string;
  image_url: string;
  preview_url: string | null;
  categoria_data: { name: string } | null;
};

// Only the fields used by the public cards. Do not fetch downloads or submissions.
const PUBLIC_FIELDS =
  "id,title,image_url,preview_url,categoria_data:categories!categoria(name)";

export async function readGalleryDesigns(
  client: SupabaseClient,
  signal?: AbortSignal
): Promise<GalleryDesign[] | null> {
  try {
    const query = client
      .from("designs")
      .select(PUBLIC_FIELDS)
      .order("created_at", { ascending: false });
    const { data, error } = await (signal ? query.abortSignal(signal) : query)
      .overrideTypes<GalleryDesign[], { merge: false }>();
    return error ? null : (data ?? []);
  } catch {
    return null;
  }
}
