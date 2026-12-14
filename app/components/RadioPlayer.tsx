"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { getRadioTracks, type RadioUniverse } from "../data/media";

const names: Record<RadioUniverse,string> = { ltc:"LTC Radio", seaklone:"CYCLONE RADIO", skylen:"SKY RADIO", wolfibeat:"WOLF RADIO", studio:"Studio Radio" };

export default function RadioPlayer({ universe }: { universe: RadioUniverse }) {
  const tracks = getRadioTracks(universe);
  const [selection, setSelection] = useState<{universe: RadioUniverse; index:number}>({universe:"ltc",index:0});
  const [status, setStatus] = useState("");
  const audio = useRef<HTMLAudioElement>(null);
  const index = selection.universe === universe ? selection.index % Math.max(1,tracks.length) : 0;
  const track = tracks[index];
  const trackSrc = track?.src;

  useEffect(() => {
    // Switching source never starts sound without an explicit user interaction.
    const element = audio.current;
    if (element && trackSrc) element.load();
  }, [trackSrc]);

  useEffect(() => {
    const stopRadio = (event: Event) => {
      if (event.target instanceof HTMLVideoElement && !event.target.muted) audio.current?.pause();
    };
    document.addEventListener("play", stopRadio, true);
    return () => document.removeEventListener("play", stopRadio, true);
  }, []);

  if (!track) return <div className="ltc-radio ltc-radio--empty" aria-label={names[universe]}><div className="ltc-radio__copy"><Link href="/radio"><strong>{names[universe]}</strong></Link><span>Programmation à venir</span></div></div>;

  const next = () => { setStatus(""); setSelection({ universe, index:(index+1)%tracks.length }); };
  return <div className="ltc-radio" aria-label={names[universe]}>
    <div className="ltc-radio__copy">
      <Link href="/radio"><strong>{track.artist} — {track.title}</strong></Link>
      <audio ref={audio} src={track.src} controls preload="none" aria-label={track.artist+" — "+track.title}
        onPlay={() => { document.querySelectorAll("video").forEach(video => { if(!video.muted) video.pause(); }); setStatus(""); }}
        onError={() => setStatus("Audio indisponible")}
        onEnded={next} />
      {status && <span className="ltc-radio__status" role="status">{status}</span>}
    </div>
    <button type="button" onClick={next} disabled={tracks.length<2} aria-label="Morceau suivant">›</button>
  </div>;
}
