import Link from "next/link";
export default function StudioEquipment({house=false}:{house?:boolean}){
 return <section id="materiel" className="content-section studio-equipment"><p className="eyebrow">{house?"LTC STUDIOS / INFRASTRUCTURE":"TOMALAPROD / GEAR"}</p><h2>{house?"Studio principal & mobile.":"Matériel de prise de son."}</h2>
 <p>{house?"Les sessions sont opérées par TOMALAPROD.":"Le choix du microphone et de la configuration dépend de la voix, du lieu et du projet."}</p>
 <div className="studio-equipment-grid"><article><h3>Studio mobile</h3><ul><li>Shure SM7B</li><li>Shure SM58</li><li>Antelope Audio Zen Go</li></ul></article><article><h3>Studio principal</h3><p>Microphones disponibles dans le parc studio :</p><ul><li>Shure SM7B</li><li>RØDE NT2-A</li><li>Antelope Audio Edge Duo</li></ul><p>Inventaire complet à venir.</p></article></div>
 {house&&<Link className="text-link" href="/ingenieurs-son/tom-a-la-prod">Découvrir TOMALAPROD →</Link>}</section>;
}
