import Link from "next/link";
import s from "./studio-inventory.module.css";

const stations=[
 {id:"01",label:"Prise mobile",power:"Voix, podcasts et sessions hors studio.",setup:"Un micro dynamique et une interface compacte pour une configuration légère."},
 {id:"02",label:"Studio principal",power:"Plusieurs prises et configurations dans la même session.",setup:"Le micro et l’interface sont choisis selon la voix, la pièce et le nombre de sources."},
 {id:"03",label:"Chaîne analogique",power:"Mettre en forme le signal avant ou pendant le mix.",setup:"Égalisation, contrôle des sifflantes ou compression selon le besoin du morceau."},
 {id:"04",label:"Production et écoute",power:"Créer, comparer et contrôler le mix.",setup:"Contrôle dans Studio One, sur enceintes et au casque selon l’étape."},
];
function InventoryCard({index}:{index:number}){
 const item=stations[index];
 return <details className={s.card}><summary><span className={s.num}>{item.id}</span><span>Fiche de configuration</span><span className={s.preview} aria-hidden="true">{item.power}</span></summary>
 <dl className={s.data}><div><dt>Mode</dt><dd>{item.label}</dd></div><div><dt>Usage</dt><dd>{item.power}</dd></div><div><dt>Configuration</dt><dd>{item.setup}</dd></div></dl></details>;
}
export default function StudioEquipment({house=false}:{house?:boolean}){
 return <section id="materiel" className="content-section studio-equipment"><p className="eyebrow">{house?"LTC STUDIOS / INFRASTRUCTURE":"TOMALAPROD / GEAR"}</p><h2>{house?"Studio principal & mobile.":"Matériel de prise de son."}</h2>
 <p>{house?"Les sessions sont opérées par TOMALAPROD.":"Le choix du microphone et de la configuration dépend de la voix, du lieu et du projet."}</p>
 <div className="studio-equipment-grid"><article><h3>Studio mobile</h3><ul><li>Shure SM7B</li><li>Shure SM58</li><li>Antelope Audio Zen Go</li></ul>{!house&&<InventoryCard index={0}/>}</article><article><h3>Studio principal</h3><p>Microphones disponibles dans le parc studio :</p><ul><li>Shure SM7B</li><li>RØDE NT2-A</li><li>Antelope Audio Edge Duo</li></ul><p>Interface principale : Antelope Audio Discrete 8 Pro.</p>{!house&&<InventoryCard index={1}/>}</article><article><h3>Traitement analogique</h3><ul><li>Rack Midas Legend L10</li><li>Rupert Neve Designs 545</li><li>SPL Dual Band De-Esser</li><li>Fredenstein Artistic EQ &amp; Comp</li><li>TL Audio FAT-2 · MindPrint En-Voice</li></ul>{!house&&<InventoryCard index={2}/>}</article><article><h3>Production & écoute</h3><ul><li>SSL UF8 · Arturia KeyLab Essential 61</li><li>Monitoring PreSonus</li><li>Beyerdynamic DT 770 Pro / DT 990 Pro</li><li>Studio One</li></ul>{!house&&<InventoryCard index={3}/>}</article></div><p className="gear-note">Sélection du matériel de travail, selon disponibilité et configuration de la session.</p>
 {house&&<Link className="text-link" href="/ingenieurs-son/tom-a-la-prod">Découvrir TOMALAPROD →</Link>}</section>;
}
