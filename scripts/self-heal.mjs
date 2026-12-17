#!/usr/bin/env node
/**
 * Autonomous self-healing for Chin American Idol.
 *
 * Runs in GitHub Actions — on a 5-minute schedule AND on a `health-failure`
 * repository_dispatch fired by the uptime monitor for near-instant response —
 * so it works even when the site (Vercel) is down, because it runs on GitHub's
 * infra.
 *
 * With NO human in the loop it:
 *   1. Probes /api/health 3x to confirm a SUSTAINED failure (ignores blips).
 *   2. Classifies the failure:
 *        - app/deploy broken  (health unreachable / 5xx / no JSON)
 *        - dependency down     (structured 503 with checks.supabase.ok === false)
 *   3. Recovers:
 *        - bad deploy  -> Vercel Instant Rollback to the previous good
 *                         deployment, but ONLY if the current prod deploy is
 *                         recent (prevents rolling back for a platform/dependency
 *                         issue and prevents re-rollback loops).
 *        - dependency  -> flips the Edge Config `failover` flag on (if wired),
 *                         which puts the site into backup voting mode. Never
 *                         rolls back (new code can't fix a DB outage).
 *   4. Emails what it detected and did (Resend), then re-checks.
 *
 * It NEVER writes or deploys new code. Rollback only moves production to an
 * existing, previously-good deployment.
 */

const HEALTH_URL = process.env.HEALTH_URL || "https://www.chinamericanidol.com/api/health";
const VERCEL_TOKEN = process.env.VERCEL_TOKEN;
const PROJECT_ID = process.env.VERCEL_PROJECT_ID;
const TEAM_ID = process.env.VERCEL_TEAM_ID || "";
const EDGE_CONFIG_ID = process.env.EDGE_CONFIG_ID || "";
const RESEND_API_KEY = process.env.RESEND_API_KEY || "";
const ALERT_TO = process.env.ALERT_TO || "";
const ALERT_FROM = process.env.ALERT_FROM || "alerts@chinamericanidol.com";
const MAX_DEPLOY_AGE_HOURS = Number(process.env.ROLLBACK_MAX_AGE_HOURS || "6");
const DRY_RUN = String(process.env.DRY_RUN || "").toLowerCase() === "true";

const teamQ = TEAM_ID ? `teamId=${encodeURIComponent(TEAM_ID)}` : "";
const vurl = (p) => `https://api.vercel.com${p}${p.includes("?") ? "&" : "?"}${teamQ}`;
const vheaders = { Authorization: `Bearer ${VERCEL_TOKEN}`, "Content-Type": "application/json" };
const log = (...a) => console.log(new Date().toISOString(), ...a);

async function probe() {
  try {
    const res = await fetch(HEALTH_URL, { signal: AbortSignal.timeout(10000), cache: "no-store" });
    let body = null;
    try { body = await res.json(); } catch { /* not JSON */ }
    const ok = res.status === 200 && (!body || body.ok !== false);
    return { ok, status: res.status, body };
  } catch (e) {
    return { ok: false, status: 0, error: String(e?.message || e) };
  }
}

async function confirmFailure() {
  const results = [];
  for (let i = 0; i < 3; i++) {
    const r = await probe();
    results.push(r);
    if (r.ok) return { failing: false, results };
    if (i < 2) await sleep(7000);
  }
  return { failing: true, results };
}

async function listProdDeployments() {
  const res = await fetch(vurl(`/v7/deployments?projectId=${PROJECT_ID}&target=production&limit=20`), { headers: vheaders });
  if (!res.ok) throw new Error(`list deployments ${res.status}: ${await res.text()}`);
  return (await res.json()).deployments || [];
}

async function rollback(deploymentId, reason) {
  const res = await fetch(
    vurl(`/v1/projects/${PROJECT_ID}/rollback/${deploymentId}?description=${encodeURIComponent(reason)}`),
    { method: "POST", headers: vheaders }
  );
  return { status: res.status, ok: res.status >= 200 && res.status < 300, text: await res.text() };
}

async function setFailover(on) {
  if (!EDGE_CONFIG_ID) return { skipped: true };
  const res = await fetch(vurl(`/v1/edge-config/${EDGE_CONFIG_ID}/items`), {
    method: "PATCH",
    headers: vheaders,
    body: JSON.stringify({ items: [{ operation: "upsert", key: "failover", value: on }] }),
  });
  return { status: res.status, ok: res.ok, text: await res.text() };
}

async function email(subject, text) {
  if (!RESEND_API_KEY || !ALERT_TO) { log("[email skipped — not configured]", subject); return; }
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: ALERT_FROM, to: ALERT_TO.split(",").map((s) => s.trim()), subject, text }),
    });
    log("[email]", res.status, subject);
  } catch (e) { log("[email error]", String(e)); }
}

const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

async function main() {
  if (!VERCEL_TOKEN || !PROJECT_ID) {
    // Not wired up yet (no Vercel secrets). Skip cleanly instead of failing,
    // so an unconfigured install doesn't spam failure emails every run.
    log("Self-heal not configured (no VERCEL_TOKEN / VERCEL_PROJECT_ID) — skipping.");
    return;
  }

  const { failing, results } = await confirmFailure();
  if (!failing) { log("Health OK."); return; }

  const last = results[results.length - 1];
  log("SUSTAINED FAILURE", JSON.stringify(results));

  const structured = !!(last.body && typeof last.body === "object" && last.body.checks);
  const supabaseDown = structured && last.body.checks?.supabase?.ok === false;
  const appBroken = !structured; // couldn't even get our health JSON -> app/deploy itself is failing
  const probeText = JSON.stringify(results, null, 2);

  // ---- Dependency outage: fail over, never roll back ----
  if (!appBroken) {
    const which = supabaseDown ? "Supabase (database)" : "an upstream dependency";
    const fo = DRY_RUN ? { skipped: true, dry: true } : await setFailover(true);
    const foMsg = fo.skipped
      ? "Failover flag NOT wired (no EDGE_CONFIG_ID) — site stays in error state until the dependency recovers."
      : fo.ok ? "Flipped the Edge Config `failover` flag ON — site is now in backup voting mode."
      : `Tried to flip failover flag but got ${fo.status}: ${fo.text}`;
    await email(
      `⚠️ Chin Idol: ${which} down — ${fo.ok ? "failed over" : "needs attention"}`,
      `The app is up but ${which} is failing its health check.\n\n${foMsg}\n\nA code rollback would NOT help, so none was done.\n\nProbes:\n${probeText}`
    );
    log("Dependency path done.", foMsg);
    return;
  }

  // ---- App/deploy broken: roll back a RECENT bad deploy ----
  let deployments = [];
  try { deployments = await listProdDeployments(); }
  catch (e) {
    await email("⚠️ Chin Idol DOWN — couldn't reach Vercel to roll back", `Health failing and listing deployments failed: ${e}\n\nProbes:\n${probeText}`);
    process.exit(1);
  }

  const ready = deployments.filter((d) => (d.readyState || d.state) === "READY");
  const current = ready.find((d) => d.readySubstate === "PROMOTED") || ready[0];
  const target = ready.find((d) => (d.uid || d.id) !== (current?.uid || current?.id));
  const ageHours = current?.created ? (Date.now() - current.created) / 3_600_000 : Infinity;

  if (!current || ageHours > MAX_DEPLOY_AGE_HOURS) {
    await email(
      "⚠️ Chin Idol DOWN — manual attention needed",
      `The site is unreachable/erroring, but the live production deploy is ${isFinite(ageHours) ? ageHours.toFixed(1) + "h old" : "of unknown age"} ` +
      `(> ${MAX_DEPLOY_AGE_HOURS}h), so this is unlikely to be a bad deploy — auto-rollback was NOT triggered to avoid making it worse.\n\nProbes:\n${probeText}`
    );
    log("App broken but deploy not recent — alert only.");
    return;
  }
  if (!target) {
    await email("⚠️ Chin Idol DOWN — no previous deploy to roll back to", `Probes:\n${probeText}`);
    process.exit(1);
  }

  const targetId = target.uid || target.id;
  const reason = `Auto-rollback: /api/health failing (status ${last.status})`;
  log(`Rolling back to ${targetId} (${target.url})`);

  if (DRY_RUN) {
    await email("🧪 Chin Idol self-heal DRY RUN", `Would roll back to ${targetId} (${target.url}).\n\nProbes:\n${probeText}`);
    return;
  }

  const rb = await rollback(targetId, reason);
  if (rb.status === 409) { log("Rollback already running (409)."); return; }
  if (!rb.ok) {
    await email("⚠️ Chin Idol DOWN — rollback FAILED", `Rollback returned ${rb.status}: ${rb.text}\n\nProbes:\n${probeText}`);
    process.exit(1);
  }

  await sleep(45000);
  const after = await probe();
  await email(
    after.ok ? "✅ Chin Idol auto-recovered (rolled back)" : "⚠️ Chin Idol still down after rollback",
    `Detected a sustained health failure on a recent deploy and rolled production back to ${targetId} (${target.url}).\n\n` +
    `Post-rollback health: ${after.ok ? "OK ✅" : `STILL FAILING (status ${after.status})`}.\n\nFailure probes:\n${probeText}`
  );
  log("Done. Recovered:", after.ok);
}

main().catch((e) => { console.error(e); process.exit(1); });
