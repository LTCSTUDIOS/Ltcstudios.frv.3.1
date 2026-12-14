import type {Metadata} from "next";
import {PageHero} from "../../../components/Elements";
export const metadata:Metadata={title:"WOLFIBEAT · Beat Store",alternates:{canonical:"/marques/wolfibeat/store"}};
export const dynamic="force-dynamic";
export default function BeatStore(){
  let embed:string|undefined;
  try{const u=new URL(process.env.LTC_WOLFIBEAT_BLAZE_URL??"");if(u.protocol==="https:"&&(u.hostname==="beatstars.com"||u.hostname.endsWith(".beatstars.com")))embed=u.href;}catch{}
  return <><PageHero index="02 / STORE" eyebrow="WOLFIBEAT · Licences" title="Beat Store." introduction="Explorez les productions et choisissez votre licence. Les transactions sont actuellement gérées par BeatStars."/>
    <section className="content-section"><h2>Catalogue officiel.</h2>
      {embed&&<iframe title="WOLFIBEAT — Blaze Player" src={embed} loading="lazy" style={{width:"100%",minHeight:"650px",border:0}} allow="encrypted-media" referrerPolicy="strict-origin-when-cross-origin"/>}
      <a className="button button--paper" href="https://wolfibeat.beatstars.com">Ouvrir la boutique officielle ↗</a>
      <p>Les licences et leurs conditions sont celles affichées dans la boutique au moment de votre achat.</p>
    </section></>;
}
