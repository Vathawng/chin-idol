"use client";

import { useState } from "react";

function initials(name: string) {
  return name
    .split(" ")
    .map((p) => p[0])
    .slice(0, 2)
    .join("");
}

/**
 * Renders a person's portrait inside the dark chrome `.avatar` tile. Falls back
 * to their initials when there's no image or the image fails to load.
 * Pass `className="av"` for the circular judge variant.
 */
export default function PersonPhoto({
  src,
  name,
  className = "",
}: {
  src?: string;
  name: string;
  className?: string;
}) {
  const [errored, setErrored] = useState(false);
  const showImg = src && !errored;

  return (
    <div className={`avatar ${className}`.trim()}>
      {showImg ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={src} alt={name} onError={() => setErrored(true)} />
      ) : (
        <span className="initials">{initials(name)}</span>
      )}
    </div>
  );
}
