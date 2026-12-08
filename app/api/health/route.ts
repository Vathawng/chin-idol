import { NextResponse } from "next/server";
import { createPublicClient } from "@/lib/supabase/public";

// Health probe for the self-healing monitor. Never cached, always runs.
// Returns 200 when the app AND its critical dependency (Supabase) are reachable,
// 503 with structured detail when a dependency is down. The self-heal script
// uses the shape of this response to tell "bad deploy" (unreachable / 5xx with
// no JSON -> roll back) apart from "dependency down" (structured 503 ->
// fail over, don't roll back).
export const dynamic = "force-dynamic";
export const revalidate = 0;

async function timed<T>(fn: () => Promise<T>) {
  const t0 = Date.now();
  try {
    await fn();
    return { ok: true, ms: Date.now() - t0 };
  } catch (e: unknown) {
    return { ok: false, ms: Date.now() - t0, error: e instanceof Error ? e.message : String(e) };
  }
}

export async function GET() {
  const supabase = await timed(async () => {
    const client = createPublicClient();
    const { error } = await client
      .from("contestants")
      .select("id", { count: "exact", head: true });
    if (error) throw new Error(error.message);
  });

  const checks = { supabase };
  const ok = Object.values(checks).every((c) => c.ok);

  return NextResponse.json(
    {
      ok,
      checks,
      commit: process.env.VERCEL_GIT_COMMIT_SHA ?? null,
      env: process.env.VERCEL_ENV ?? "unknown",
      ts: new Date().toISOString(),
    },
    { status: ok ? 200 : 503, headers: { "cache-control": "no-store" } }
  );
}
