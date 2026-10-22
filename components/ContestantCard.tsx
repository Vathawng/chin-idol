import Link from "next/link";
import PersonPhoto from "./PersonPhoto";
import type { Contestant } from "@/lib/contestants";

export default function ContestantCard({
  contestant,
  showHometown = true,
}: {
  contestant: Contestant;
  showHometown?: boolean;
}) {
  const href = `/contestants/${contestant.id}`;
  return (
    <div className="card">
      <Link href={href} aria-label={`View ${contestant.name}`}>
        <PersonPhoto src={contestant.image_url} name={contestant.name} />
      </Link>
      <div className="meta">
        <span className="nm">{contestant.name}</span>
        {showHometown && (
          <span className="ht">{contestant.us_hometown || contestant.hometown}</span>
        )}
      </div>
      <Link href={href} className="btn btn-vote">
        Vote Now
      </Link>
    </div>
  );
}
