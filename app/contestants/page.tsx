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

  // Categorize by US hometown. Until that data is added in Supabase we fall
  // back to the Chin homeland hometown so the roster still reads as grouped.
  const order: string[] = [];
  const groups: Record<string, Contestant[]> = {};
  for (const c of contestants) {
    const key = c.us_hometown || c.hometown || "To be announced";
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
            {contestants.length} {contestants.length === 1 ? "voice" : "voices"}, grouped by hometown. Tap a
            performer to cast your vote.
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
