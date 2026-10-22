const PLATFORM = process.env.NEXT_PUBLIC_STREAM_PLATFORM; // "youtube" | "facebook"
const YOUTUBE_CHANNEL_ID = process.env.NEXT_PUBLIC_YOUTUBE_CHANNEL_ID;
const FACEBOOK_VIDEO_URL = process.env.NEXT_PUBLIC_FACEBOOK_VIDEO_URL;

export default function LiveStreamPlayer({ isLive = false }: { isLive?: boolean }) {
  const hasYouTube = PLATFORM === "youtube" && YOUTUBE_CHANNEL_ID;
  const hasFacebook = PLATFORM === "facebook" && FACEBOOK_VIDEO_URL;

  const facebookSrc = FACEBOOK_VIDEO_URL
    ? `https://www.facebook.com/plugins/video.php?href=${encodeURIComponent(
        FACEBOOK_VIDEO_URL
      )}&show_text=false&autoplay=true`
    : "";

  return (
    <div className="player">
      {isLive && (
        <span className="live-badge">
          <span className="dot" style={{ background: "#fff", boxShadow: "none" }} aria-hidden="true" /> LIVE NOW
        </span>
      )}

      {hasYouTube ? (
        <iframe
          src={`https://www.youtube.com/embed/live_stream?channel=${YOUTUBE_CHANNEL_ID}&autoplay=1`}
          title="Chin American Idol — Live on YouTube"
          allow="accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
        />
      ) : hasFacebook ? (
        <iframe
          src={facebookSrc}
          title="Chin American Idol — Live on Facebook"
          allow="autoplay; clipboard-write; encrypted-media; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <div className="play" aria-hidden="true" />
      )}
    </div>
  );
}
