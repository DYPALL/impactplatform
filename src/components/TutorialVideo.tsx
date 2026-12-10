import { useRef, useState } from "react";
import { Maximize } from "lucide-react";
import { Button } from "@/components/ui/button";

/** Key this view by tutorial so changing steps stops playback and clears failures. */
export function TutorialVideo({ src, title, poster }: { src: string | null; title: string; poster: string }) {
  const [failed, setFailed] = useState(false);
  const videoRef = useRef<HTMLVideoElement>(null);
  if (!src || failed) {
    return (
      <div className="w-full">
        <img src={poster} alt={title} className="aspect-video w-full rounded-lg object-cover" />
        {failed && <p role="status" className="mt-3 text-sm text-muted-foreground">This video is unavailable right now.</p>}
      </div>
    );
  }
  const goFullscreen = () => {
    const video = videoRef.current as (HTMLVideoElement & { webkitEnterFullscreen?: () => void }) | null;
    if (!video) return;
    if (video.requestFullscreen) void video.requestFullscreen().catch(() => video.webkitEnterFullscreen?.());
    else video.webkitEnterFullscreen?.();
  };
  return (
    <div className="w-full">
      <video ref={videoRef} className="aspect-video w-full rounded-lg bg-muted" src={src} poster={poster} controls playsInline preload="none" aria-label={`${title} video tutorial`} onError={() => setFailed(true)} />
      <div className="mt-3 flex justify-end">
        <Button variant="outline" size="sm" className="rounded-full" onClick={goFullscreen}><Maximize />Full screen</Button>
      </div>
    </div>
  );
}
