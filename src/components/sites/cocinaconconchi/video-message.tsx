"use client";

import { useRef, useState } from "react";
import { ASSET_BASE, asset } from "@/lib/config";

/** Conchi's message: poster with an orange play button; native controls appear once it plays. */
export function VideoMessage() {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const [controls, setControls] = useState(false);

  return (
    <div className="video" data-rv="zoom">
      <video
        ref={videoRef}
        preload="none"
        playsInline
        controls={controls}
        poster={asset("poster-fcddfbaa.jpg")}
        onPlay={() => {
          setPlaying(true);
          setControls(true);
        }}
        onEnded={() => setPlaying(false)}
      >
        <source src={`${ASSET_BASE}/v/mensaje-d2aa5322.mp4`} type="video/mp4" />
      </video>
      <button
        type="button"
        className="play vp"
        aria-label="Ver el vídeo"
        hidden={playing}
        onClick={() => {
          setControls(true);
          void videoRef.current?.play();
        }}
      >
        <i>
          <svg width="30" height="30" viewBox="0 0 24 24" fill="#fff">
            <path d="M8 5v14l11-7z" />
          </svg>
        </i>
        <span>Ver mensaje</span>
      </button>
    </div>
  );
}
