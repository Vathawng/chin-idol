import Link from "next/link";
import Image from "next/image";
import ContestantsSection from "@/components/ContestantsSection";
import PanelCard from "@/components/PanelCard";
import ScrollReveal from "@/components/ScrollReveal";
import { MOCK_PANEL } from "@/lib/contestants";
import { getContestants } from "@/lib/supabase/contestants";
import { getVotingStatus } from "@/lib/supabase/rounds";

// Neither getContestants() nor getVotingStatus() touch cookies/auth, so this
// page is regenerated at most every 15 seconds instead of on every load.
export const revalidate = 15;

export default async function HomePage() {
  const [contestants, votingStatus] = await Promise.all([
    getContestants(),
    getVotingStatus(),
  ]);

  return (
    <div>
      {/* Hero — dark stage, text left / logo right */}
      <section className="stage">
        <div className="sparkles" aria-hidden="true">
          <i style={{ left: "14%", top: "24%", animationDelay: "0s" }} />
          <i style={{ left: "84%", top: "20%", animationDelay: "1.1s" }} />
          <i style={{ left: "26%", top: "66%", animationDelay: "2s" }} />
          <i style={{ left: "72%", top: "60%", animationDelay: "0.6s" }} />
          <i style={{ left: "52%", top: "12%", animationDelay: "1.6s" }} />
          <i style={{ left: "90%", top: "48%", animationDelay: "2.6s" }} />
        </div>
        <div className="wrap">
          <h1 className="sr-only">Chin American Idol</h1>
          <div className="hero">
            <div className="hero-text">
              <span className="eyebrow">
                {votingStatus.open && (
                  <>
                    Live Now <span className="sep">·</span>{" "}
                  </>
                )}
                2025 Season
              </span>
              <p className="headline">Every voice from the hills deserves a stage</p>
              <p className="sub">
                Back your favorite performer for <b>$1 a vote</b>. No sign-up, and vote as many times as you like.
              </p>
              <div className="cta">
                <Link href="/contestants" className="btn btn-vote">
                  Vote Now
                </Link>
                <Link href="/watch" className="btn btn-ghost">
                  Watch Live <span className="dot" aria-hidden="true" />
                </Link>
              </div>
            </div>
            <div className="hero-art">
              <span className="emblem">
                <Image src="/images/logo.png" alt="" aria-hidden="true" width={461} height={333} quality={90} priority />
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* Meet the Contestants */}
      <section id="contestants" className="band wrap">
        <ContestantsSection contestants={contestants} />
      </section>

      {/* Meet the Panel */}
      <section className="band wrap">
        <ScrollReveal>
          <div className="sec-head">
            <h2 className="sec">Meet the Panel</h2>
          </div>
        </ScrollReveal>
        <div className="panel-row">
          {MOCK_PANEL.map((m, i) => (
            <ScrollReveal key={m.id} delay={i * 70}>
              <PanelCard member={m} />
            </ScrollReveal>
          ))}
        </div>
      </section>
    </div>
  );
}
