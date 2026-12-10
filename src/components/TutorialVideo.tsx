import { useState } from "react";

/** Key this view by tutorial so changing steps stops playback and clears failures. */
export function TutorialVideo({ src, title, poster }: { src: string | null; title: string; poster: string }) {
  const [failed, setFailed] = useState(false);
  if (!src || failed) {
    return (
      <div className="w-full">
        <img src={poster} alt={title} className="aspect-video w-full rounded-lg object-cover" />
        {failed && <p role="status" className="mt-3 text-sm text-muted-foreground">This video is unavailable right now.</p>}
      </div>
    );
  }
  return (
    <div className="w-full">
      <video className="aspect-video w-full rounded-lg bg-muted" src={src} poster={poster} controls playsInline preload="none" aria-label={`${title} video tutorial`} onError={() => setFailed(true)} />
    </div>
  );
}
