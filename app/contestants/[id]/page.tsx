import Link from "next/link";
import { notFound } from "next/navigation";
import PersonPhoto from "@/components/PersonPhoto";
import VoteWidget from "@/components/VoteWidget";
import { VOTE_PRICE_CENTS } from "@/lib/contestants";
import { getContestant } from "@/lib/supabase/contestants";
import { getVotingStatus } from "@/lib/supabase/rounds";

// Same reasoning as the homepage — neither fetcher touches cookies, so this
// page can be cached instead of hitting Supabase on every visit.
export const revalidate = 15;

export default async function ContestantPage({ params }: { params: { id: string } }) {
  const [contestant, votingStatus] = await Promise.all([
    getContestant(params.id),
    getVotingStatus(),
  ]);
  if (!contestant) notFound();

  return (
    <div className="detail">
      <Link href="/contestants" className="link back">
        <span className="ar" aria-hidden="true">←</span> All contestants
      </Link>
      <div className="detail-grid">
        <div className="photo">
          <PersonPhoto src={contestant.image_url} name={contestant.name} />
        </div>
        <div className="bio">
          {contestant.us_hometown && <p className="place">{contestant.us_hometown}</p>}
          <h1>{contestant.name}</h1>
          {contestant.hometown && (
            <p className="funfact">
              <span className="ff-ico" aria-hidden="true">⛰</span>
              <span className="ff-label">Hometown in Chin State</span>
              <b>{contestant.hometown}</b>
            </p>
          )}
          <p className="text">{contestant.bio}</p>
          <VoteWidget
            contestantId={contestant.id}
            contestantName={contestant.name}
            pricePerVote={VOTE_PRICE_CENTS / 100}
            votingStatus={votingStatus}
          />
        </div>
      </div>
    </div>
  );
}
