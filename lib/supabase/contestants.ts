import { createPublicClient } from "@/lib/supabase/public";
import type { Contestant } from "@/lib/contestants";

// Public read — RLS policy "contestants are public" allows this with just
// the anon key, no auth required. Used on the homepage and contestant list.
//
// We select("*") so that the optional `us_hometown` column can be added to
// Supabase later without this query erroring before the column exists.
export async function getContestants(): Promise<Contestant[]> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("contestants")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error || !data) {
    console.error("Failed to load contestants:", error);
    return [];
  }
  return data as Contestant[];
}

export async function getContestant(id: string): Promise<Contestant | null> {
  const supabase = createPublicClient();
  const { data, error } = await supabase
    .from("contestants")
    .select("*")
    .eq("id", id)
    .single();

  if (error || !data) return null;
  return data as Contestant;
}
