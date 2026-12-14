import type {Metadata} from "next";
import Link from "next/link";
import {PageHero} from "../../components/Elements";
export const metadata:Metadata={title:"RDLO · Rappeurs de l’ombre",alternates:{canonical:"/artistes/rdlo"}};
export default function RDLO(){return <><PageHero index="05" eyebrow="RDLO / RAPPEURS DE L’OMBRE" title="Rappeurs de l’ombre." introduction="Un univers collectif en construction, consacré à la création musicale et à la scène."/><section className="content-section"><h2>RDLO RADIO.</h2><p>Écoutez les titres du collectif.</p><Link className="button button--paper" href="/artistes/rdlo/radio">Choisir une fréquence</Link></section><section id="contact" className="content-section"><h2>Scène & collaboration.</h2><a href="mailto:ltc.studios.label@gmail.com?subject=RDLO%20-%20Contact">Contacter LTC Studios ↗</a></section></>;}
