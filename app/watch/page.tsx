import LiveStreamPlayer from "@/components/LiveStreamPlayer";

const IS_LIVE = process.env.NEXT_PUBLIC_IS_LIVE === "true";

export default function WatchPage() {
  return (
    <div className="watch wrap">
      <span className="eyebrow">Chin American Idol</span>
      <h1>Watch the Show</h1>
      <LiveStreamPlayer isLive={IS_LIVE} />
      <p className="note">
        {IS_LIVE
          ? "Streaming now — vote for your favorite while you watch."
          : "Not currently live. Check back at showtime, or catch up on the latest episode above."}
      </p>
    </div>
  );
}
