"use client";

import {useUniversePath as usePathname} from "./useUniversePath";
import Link from "next/link";
import { creativeUniverses, primaryNavigation, site, universeThemes } from "../data/site";

export function SiteFooter() {
  const pathname=usePathname();
  const universe=universeThemes.find(({path})=>pathname===path||pathname?.startsWith(path+"/"));
  const contact=universe?.key==="skylen"?{href:"https://linktr.ee/skylenthecreator",label:"Contacter SKYLEN. · Réseaux"}:universe?.key==="seaklone"?{href:"mailto:"+site.email+"?subject=SeaKlone%20-%20Booking",label:"Booking SeaKlone · "+site.email}:universe?.key==="studio"?{href:"mailto:tomalaprod.ltc@gmail.com",label:"tomalaprod.ltc@gmail.com"}:universe?.key==="wolfibeat"?{href:"https://www.instagram.com/wolfibeat.ltc/",label:"WOLFIBEAT · Instagram"}:{href:"mailto:"+site.email,label:site.email};
  return (
    <footer className="site-footer" id="artist-contact">
      <div className="site-footer__lead">
        <p className="eyebrow eyebrow--light">{universe?universe.name+" / CONTACT":"Un projet, une œuvre, un catalogue"}</p>
        <h2>{universe?.key==="skylen"?"Restons sur la même fréquence.":universe?.key==="studio"?"Prêt à enregistrer ?":universe?.key==="seaklone"?"Proposer une collaboration.":universe?.key==="wolfibeat"?"Créons la prochaine production.":"Construisons quelque chose qui mérite de durer."}</h2>
        <a
          className="button button--paper"
          href={contact.href} target={contact.href.startsWith("https:")?"_blank":undefined} rel="noopener noreferrer"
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
          <p className="footer-label">{universe? "Contact & informations":"Informations"}</p>
          <nav aria-label="Informations légales">
            <a href={contact.href} target={contact.href.startsWith("https:")?"_blank":undefined} rel="noopener noreferrer">{contact.label}</a>
            {universe?.key==="wolfibeat"&&<><a href={"mailto:"+site.email+"?subject=WOLFIBEAT%20-%20Contact"}>Email professionnel WOLFIBEAT (via LTC)</a><a target="_blank" rel="noopener noreferrer" href="https://www.youtube.com/@WOLFIBEAT">YouTube WOLFIBEAT ↗</a><Link href="/beatmakers/wolfibeat/store">Beat Store</Link></>}
            {universe && <Link href="/contact">Contact LTC Studios</Link>}
            <Link href="/mentions-legales">Mentions légales</Link>
            <Link href="/confidentialite">Confidentialité</Link>
          </nav>
        </div>
      </div>
    </footer>
  );
}
