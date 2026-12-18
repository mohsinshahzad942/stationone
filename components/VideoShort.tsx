"use client";
import { useState } from "react";

/**
 * Click-to-play YouTube Short. Nothing is loaded from YouTube until the
 * visitor presses play, apart from the poster image; the player itself uses
 * the privacy-enhanced youtube-nocookie.com domain.
 */
export default function VideoShort({ id, title }: { id: string; title: string }) {
  const [on, setOn] = useState(false);
  const [poster, setPoster] = useState(true);
  return (
    <div className="relative mx-auto aspect-[9/16] w-full max-w-[380px] overflow-hidden rounded-[22px] border border-line bg-graphite shadow-[0_40px_120px_rgb(0_0_0/.6)]">
      {on ? (
        <iframe
          title={title}
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1&playsinline=1&rel=0&modestbranding=1`}
          className="absolute inset-0 h-full w-full"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
        />
      ) : (
        <button type="button" onClick={() => setOn(true)} className="group absolute inset-0 block w-full text-left" aria-label={`Play video: ${title}`}>
          <div aria-hidden className="absolute inset-0 bg-[radial-gradient(80%_60%_at_50%_30%,rgb(77_141_255/.25),transparent_70%),linear-gradient(to_bottom,#141922,#07090d)]" />
          {poster && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`}
              alt=""
              loading="lazy"
              onError={() => setPoster(false)}
              className="absolute inset-0 h-full w-full scale-[1.34] object-cover transition duration-700 group-hover:scale-[1.4]"
            />
          )}
          <div aria-hidden className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
          <span aria-hidden className="absolute left-1/2 top-1/2 grid h-20 w-20 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/30 bg-white/10 backdrop-blur-md transition group-hover:scale-110 group-hover:bg-white/20">
            <svg viewBox="0 0 24 24" className="ml-1 h-8 w-8 fill-white"><path d="M8 5v14l11-7z" /></svg>
          </span>
          <span className="absolute inset-x-0 bottom-0 p-6 text-xs uppercase tracking-[0.22em] text-silver">Tap to play · YouTube</span>
        </button>
      )}
    </div>
  );
}
