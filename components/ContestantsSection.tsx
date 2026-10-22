import Link from "next/link";
import ContestantCard from "./ContestantCard";
import ScrollReveal from "./ScrollReveal";
import type { Contestant } from "@/lib/contestants";

export default function ContestantsSection({
  contestants,
}: {
  contestants: Contestant[];
}) {
  const teaser = contestants.slice(0, 8);

  return (
    <>
      <ScrollReveal>
        <div className="sec-head">
          <div>
            <h2 className="sec">Meet the Contestants</h2>
            <p>Voices from across Chin State. Tap a performer to cast your vote.</p>
          </div>
          <Link href="/contestants" className="link">
            See all contestants <span className="ar" aria-hidden="true">→</span>
          </Link>
        </div>
      </ScrollReveal>
      <div className="grid">
        {teaser.map((c, i) => (
          <ScrollReveal key={c.id} delay={i * 55}>
            <ContestantCard contestant={c} />
          </ScrollReveal>
        ))}
      </div>
    </>
  );
}
