'use client';

import { useState } from 'react';

/** Shows the poster until clicked, then loads the YouTube player. */
export function VideoPlayer({ videoId, radius }: { videoId: string; radius: number }) {
  const [playing, setPlaying] = useState(false);
  const params = 'iv_load_policy=3&rel=0&modestbranding=1&playsinline=1&autoplay=1';
  return (
    <article className="video-player" style={{ borderRadius: radius }} onClick={() => setPlaying(true)}>
      {playing ? (
        <iframe
          title="Youtube Video"
          src={`https://www.youtube.com/embed/${videoId}?${params}`}
          allow="presentation; fullscreen; accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture"
        />
      ) : (
        <>
          <div style={{ backgroundImage: `url(https://i.ytimg.com/vi_webp/${videoId}/sddefault.webp)` }} />
          <button type="button" aria-label="Play">
            <svg height="100%" viewBox="0 0 68 48" width="100%" aria-hidden="true">
              <path d="M66.52,7.74c-0.78-2.93-2.49-5.41-5.42-6.19C55.79,.13,34,0,34,0S12.21,.13,6.9,1.55 C3.97,2.33,2.27,4.81,1.48,7.74C0.06,13.05,0,24,0,24s0.06,10.95,1.48,16.26c0.78,2.93,2.49,5.41,5.42,6.19 C12.21,47.87,34,48,34,48s21.79-0.13,27.1-1.55c2.93-0.78,4.64-3.26,5.42-6.19C67.94,34.95,68,24,68,24S67.94,13.05,66.52,7.74z" />
              <path d="M 45,24 27,14 27,34" fill="#fff" />
            </svg>
          </button>
        </>
      )}
    </article>
  );
}
