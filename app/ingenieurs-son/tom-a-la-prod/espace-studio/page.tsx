import type {Metadata} from "next";
import Link from "next/link";
import SessionSheet from "../../../espace-studio/SessionSheet";
import s from "../../../components/carnet.module.css";
export const metadata:Metadata={title:"Espace studio · TOMALAPROD",robots:{index:false,follow:false}};
export default function StudioPortal(){return <><section className={s.cover}><div><p>TOMALAPROD / PREPARATION</p><h1>Votre espace studio.</h1><p>Préparez vos fichiers avant la session.</p><a href="#fiche">Préparer ma fiche ↓</a></div><aside><h2>Choisir une prestation</h2><p>Enregistrement, mixage ou mastering : choisissez le formulaire correspondant.</p><Link href="/ingenieurs-son/tom-a-la-prod/reserver">Toutes les prestations →</Link><p><Link href="/espace">Mon espace privé LTC ↗</Link></p></aside></section><SessionSheet/></>}
