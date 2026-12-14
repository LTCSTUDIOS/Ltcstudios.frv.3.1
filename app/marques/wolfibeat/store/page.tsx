import Link from "next/link";
import type {Metadata} from "next";
import {PageHero} from "../../../components/Elements";
export const metadata:Metadata={title:"WOLFIBEAT · Beat Store",alternates:{canonical:"/beatmakers/wolfibeat/store"}};
export const dynamic="force-dynamic";
export default function BeatStore(){
  let embed:string|undefined;
  try{const u=new URL(process.env.LTC_WOLFIBEAT_BLAZE_URL??"");if(u.protocol==="https:"&&(u.hostname==="beatstars.com"||u.hostname.endsWith(".beatstars.com")))embed=u.href;}catch{}
  return <><PageHero index="02 / STORE" eyebrow="WOLFIBEAT · Licences" title="Beat Store." introduction="Explorez les productions et choisissez votre licence. Les transactions sont actuellement gérées par BeatStars."/>
    <section className="content-section"><h2>Catalogue officiel.</h2>
      {embed&&<iframe title="WOLFIBEAT — Blaze Player" src={embed} loading="lazy" style={{width:"100%",minHeight:"650px",border:0}} allow="encrypted-media" referrerPolicy="strict-origin-when-cross-origin"/>}
      <div className="action-row"><a target="_blank" rel="noopener noreferrer" className="button button--paper" href="https://wolfibeat.beatstars.com">Écouter et acheter sur BeatStars ↗</a><a target="_blank" rel="noopener noreferrer" className="text-link" href="https://www.youtube.com/@WOLFIBEAT">Chaîne YouTube WOLFIBEAT ↗</a></div>
      {!embed&&<p>Le lecteur commercial intégré sera disponible après configuration du Blaze Player. Si BeatStars ne s’ouvre pas, <Link className="text-link" href="/beatmakers/wolfibeat/radio">écoutez WOLF RADIO</Link> ou <Link className="text-link" href="/beatmakers/wolfibeat#brief">demandez une licence à WOLFIBEAT</Link>.</p>}
      <p><Link className="text-link" href="/beatmakers/wolfibeat#brief">Commander une instrumentale sur mesure →</Link></p>
      <p>Les licences et leurs conditions sont celles affichées dans la boutique au moment de votre achat.</p>
    </section></>;
}
