import Link from "next/link";
import {Rift} from "../../components/Rift";
import LabTracks from "./LabTracks";
import styles from "./level.module.css";
export const metadata={title:"LTC LAB · Laboratory",alternates:{canonical:"/radio/laboratory"}};
export default function Laboratory(){

 return <section className={"lab-world content-section "+styles.level}>
 <div className={styles.field} aria-hidden="true"/>
 <div className={styles.rack} aria-hidden="true"><div className={styles.bay}><small>LTC / SIGNAL ROUTING</small><span className={styles.jacks}/><span className={styles.jacks}/></div><div className={styles.bay}><small>COOLANT / CLOSED LOOP</small><span className={styles.coolant}/></div><div className={styles.bay}><small>BUS 07 / STUDIO LAB</small><span className={styles.fins}/></div></div>
 <Link href="/radio">← LTC Radio</Link>
 <p className="eyebrow">07 / LABORATORY</p><h1>LTC LAB</h1>
 <Rift wide inside/>
 <h2>Versions de travail</h2>
 <p>Les versions de travail et archives studio de SeaKlone ont leur fréquence ici. Pour les sorties officielles, retrouvez la <Link href="/artistes/seaklone/sorties">discographie de SeaKlone</Link>.</p>
 <LabTracks/>
 <details><summary>Comment participer ?</summary><p>Chaque artiste choisit une version et autorise sa diffusion avant l’ouverture d’une session. Il peut demander son retrait. Les retours des auditeurs resteront facultatifs. Aucune statistique d’écoute du LAB n’est collectée actuellement.</p></details>
 </section>
}
