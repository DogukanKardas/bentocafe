import { getSupabase } from "@/lib/supabase";
import { defaultContent, type Content } from "@/lib/defaults";

export const CONTENT_KEYS = ["seo", "site", "sections", "images", "menu"] as const;
const KEYS = CONTENT_KEYS;
export type ContentKey = (typeof KEYS)[number];

/**
 * Reads all content rows from Supabase and merges them over the defaults,
 * so the site keeps working with partial rows or no database at all.
 */
export async function getContent(): Promise<Content> {
  const supabase = getSupabase();
  if (!supabase) return defaultContent;

  try {
    const { data, error } = await supabase
      .from("site_content")
      .select("key, value");

    if (error || !data) return defaultContent;

    const merged: Content = structuredClone(defaultContent);
    for (const row of data) {
      if ((KEYS as readonly string[]).includes(row.key) && row.value) {
        merged[row.key as ContentKey] = row.value as never;
      }
    }
    return merged;
  } catch {
    return defaultContent;
  }
}

/** Upserts one content section. Returns an error message or null. */
export async function saveContent(
  key: ContentKey,
  value: unknown,
): Promise<string | null> {
  const supabase = getSupabase();
  if (!supabase) {
    return "Supabase is not configured (SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY missing).";
  }

  const { error } = await supabase.from("site_content").upsert({
    key,
    value,
    updated_at: new Date().toISOString(),
  });

  return error ? error.message : null;
}

/** Seeds any missing rows with the defaults. Safe to call repeatedly. */
export async function seedMissingContent(): Promise<void> {
  const supabase = getSupabase();
  if (!supabase) return;

  const { data } = await supabase.from("site_content").select("key");
  const existing = new Set((data ?? []).map((r) => r.key));

  const missing = KEYS.filter((k) => !existing.has(k));
  if (missing.length === 0) return;

  await supabase.from("site_content").upsert(
    missing.map((key) => ({
      key,
      value: defaultContent[key],
      updated_at: new Date().toISOString(),
    })),
  );
}
