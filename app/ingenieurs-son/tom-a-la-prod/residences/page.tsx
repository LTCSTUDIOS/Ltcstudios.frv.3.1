import type {Metadata} from "next";
import Link from "next/link";
import {PageHero} from "../../../components/Elements";
import ProjectBrief from "../../../components/ProjectBrief";
import MatrixRain from "../../../components/MatrixRain";
export const metadata:Metadata={title:"Résidences · TOMALAPROD",alternates:{canonical:"/ingenieurs-son/tom-a-la-prod/residences"}};
export default function StudioResidences(){return <><MatrixRain/><PageHero index="03 / MOBILE" eyebrow="TOMALAPROD · Résidences" title="Créer sur place." introduction="Organisez une résidence avec un studio mobile : prise de son, production et accompagnement selon votre projet."/><section className="content-section"><h2>Préparer la résidence.</h2><p>Précisez le lieu envisagé, les dates, les artistes présents, les objectifs et le budget. Les conditions techniques, le matériel et le déplacement sont confirmés avant engagement.</p><p>Prestation sur devis, sans réservation ni paiement automatique.</p><a className="button button--paper" href="#brief">Préparer ma demande ↓</a></section><ProjectBrief brand="residences"/><section className="content-section"><Link className="text-link" href="/ingenieurs-son/tom-a-la-prod/reserver">← Toutes les prestations TOMALAPROD</Link></section></>}
