import type { Metadata } from "next";
import ContestantCard from "@/components/ContestantCard";
import ScrollReveal from "@/components/ScrollReveal";
import { getContestants } from "@/lib/supabase/contestants";
import type { Contestant } from "@/lib/contestants";

export const revalidate = 15;

export const metadata: Metadata = {
  title: "Contestants | Chin American Idol",
  description:
    "Meet the Chin American Idol contestants, grouped by their hometown in Chin State. Tap a performer to cast your vote.",
};

export default async function ContestantsPage() {
  const contestants = await getContestants();

  // Group by hometown, preserving the sort_order the query returned.
  const order: string[] = [];
  const groups: Record<string, Contestant[]> = {};
  for (const c of contestants) {
    const key = c.hometown || "Chin State";
    if (!groups[key]) {
      groups[key] = [];
      order.push(key);
    }
    groups[key].push(c);
  }

  return (
    <div>
      <section className="roster-intro wrap">
        <ScrollReveal>
          <span className="eyebrow">2025 Season</span>
          <h1>The Contestants</h1>
          <p>
            {contestants.length} {contestants.length === 1 ? "voice" : "voices"} across{" "}
            {order.length} {order.length === 1 ? "hometown" : "hometowns"}, grouped by where they call home in
            Chin State.
          </p>
        </ScrollReveal>
      </section>

      <section className="roster wrap">
        {order.map((home) => {
          const list = groups[home];
          return (
            <div className="state-group" key={home}>
              <ScrollReveal>
                <div className="state-head">
                  <h2>{home}</h2>
                  <span className="count">
                    {list.length} {list.length === 1 ? "contestant" : "contestants"}
                  </span>
                  <span className="ln" aria-hidden="true" />
                </div>
              </ScrollReveal>
              <div className="grid">
                {list.map((c, i) => (
                  <ScrollReveal key={c.id} delay={i * 55}>
                    <ContestantCard contestant={c} showHometown={false} />
                  </ScrollReveal>
                ))}
              </div>
            </div>
          );
        })}
      </section>
    </div>
  );
}
