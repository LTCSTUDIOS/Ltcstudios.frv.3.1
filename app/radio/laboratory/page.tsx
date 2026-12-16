import Link from "next/link";
import {Rift} from "../../components/Rift";
import {trials,eligible} from "../../data/media-bank";
export const metadata={title:"LTC LAB · Laboratory",alternates:{canonical:"/radio/laboratory"}};
export default function Laboratory(){
 const authorized=trials.filter(t=>eligible(t));
 return <section className="lab-world content-section">
 <Link href="/radio">← LTC Radio</Link>
 <p className="eyebrow">07 / LABORATORY</p><h1>LTC LAB</h1>
 <Rift wide inside/>
 <h2>Versions de travail</h2>
 <p>Démos, variantes et expériences proposées par les artistes. Ce programme est distinct des sorties officielles.</p>
 {!authorized.length&&<p>Aucune session ouverte pour le moment.</p>}
 <details><summary>Comment participer ?</summary><p>Chaque artiste choisit une version et autorise sa diffusion avant l’ouverture d’une session. Il peut demander son retrait. Les retours des auditeurs resteront facultatifs. Aucune statistique d’écoute du LAB n’est collectée actuellement.</p></details>
 </section>
}
