import Image from "next/image";
import type { ProjectCover } from "../data/site";
import styles from "./music.module.css";

type MusicHeroProps = {
  name: string;
  role: string;
  introduction: React.ReactNode;
  cover?: ProjectCover;
  caption?: string;
  children: React.ReactNode;
};

export default function MusicHero({ name, role, introduction, cover, caption, children }: MusicHeroProps) {
  return (
    <section className={styles.hero}>
      <div className={styles.copy}>
        <p className="eyebrow eyebrow--light">{role}</p>
        <h1>{name}</h1>
        <p className={styles.intro}>{introduction}</p>
        <div className={styles.actions}>{children}</div>
      </div>
      {cover && <figure className={styles.art}>
        <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height}
          sizes="(max-width: 700px) 90vw, 40vw" priority />
        <figcaption>{caption}</figcaption>
      </figure>}
    </section>
  );
}
