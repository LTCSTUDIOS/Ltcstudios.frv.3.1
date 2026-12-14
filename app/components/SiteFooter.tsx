"use client";

import {usePathname} from "next/navigation";
import Link from "next/link";
import { creativeUniverses, primaryNavigation, site, universeThemes } from "../data/site";

export function SiteFooter() {
  const pathname=usePathname();
  const universe=universeThemes.find(({path})=>pathname===path||pathname?.startsWith(path+"/"));
  const contact=universe?.key==="skylen"?{href:"https://linktr.ee/skylenthecreator",label:"Contacter SKYLEN. · Réseaux"}:universe?.key==="seaklone"?{href:"mailto:seaklone.ltc@gmail.com",label:"seaklone.ltc@gmail.com"}:universe?.key==="studio"?{href:"mailto:tomalaprod.ltc@gmail.com",label:"tomalaprod.ltc@gmail.com"}:universe?.key==="wolfibeat"?{href:"https://www.instagram.com/wolfibeat.ltc/",label:"WOLFIBEAT · Instagram"}:{href:"mailto:"+site.email,label:site.email};
  return (
    <footer className="site-footer">
      <div className="site-footer__lead">
        <p className="eyebrow eyebrow--light">Un projet, une œuvre, un catalogue</p>
        <h2>Construisons quelque chose qui mérite de durer.</h2>
        <a
          className="button button--paper"
          href={contact.href}
        >
          Parler d’un projet
          <span aria-hidden="true">↗</span>
        </a>
      </div>

      <div className="site-footer__grid">
        <div>
          <Link className="wordmark wordmark--light" href="/">
            <span>LTC</span> Studios
          </Link>
          <p className="site-footer__note">
            Creative House indépendante.
            <br />
            France · © {new Date().getFullYear()}
          </p>
        </div>

        <div>
          <p className="footer-label">Navigation</p>
          <nav aria-label="Navigation de pied de page">
            {(universe?.navigation??primaryNavigation).map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="footer-label">Artistes & créatifs</p>
          <nav aria-label="Artistes et créatifs LTC Studios">
            {creativeUniverses.map((brand) => (
              <Link key={brand.href} href={brand.href}>
                {brand.name}
              </Link>
            ))}
          </nav>
        </div>

        <div>
          <p className="footer-label">Informations</p>
          <nav aria-label="Informations légales">
            <a href={contact.href}>{contact.label}</a>
            {universe && <Link href="/contact">Contact LTC Studios</Link>}
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
