import Image from "next/image";
import { skylenClip } from "../data/media";

export default function SkylenVideo() {
  // The slot remains honest until a real, authorized clip has been supplied.
  const clip = skylenClip as { src: string; poster?: string; title: string; captions?: string } | null;
  return <section className="skylen-video skylen-crt" aria-label="Skylen — clip à la une">
    {clip ? <video src={clip.src} poster={clip.poster} controls playsInline preload="none" aria-label={clip.title}>
      {clip.captions && <track kind="captions" src={clip.captions} srcLang="fr" label="Français" />}
      Votre navigateur ne prend pas en charge la vidéo.
    </video> : <div className="skylen-video__empty">
      <p>CH01 / SKYLEN TV · VIDEO SIGNAL</p>
      <Image className="skylen-screen-logo" src="/media/skylen/logo-small.png" width={144} height={69} alt="SKYLEN." priority/><p>THE CREATOR</p>
      <p>Clip à la une — à venir.</p>
    </div>}
  </section>;
}
