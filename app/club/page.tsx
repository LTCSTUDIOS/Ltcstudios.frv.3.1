import LaunchInterest from "../components/LaunchInterest";
import type {Metadata} from "next";
import Link from "next/link";
import {PageHero} from "../components/Elements";
export const metadata:Metadata={title:"LTC Club",alternates:{canonical:"/club"}};
const areas=[
 ["01 / LISTEN","MY RADIO","Retrouver ses morceaux favoris et explorer les univers de la maison.","/radio","Écouter maintenant"],
 ["02 / LEARN","ACADEMY","Apprendre, pratiquer et développer sa propre méthode créative.","/academy","Découvrir les ressources"],
 ["03 / COLLECT","PHYSICAL EDITIONS","Des œuvres à conserver : CD numérotés et futures collections.","/merch","Explorer les éditions"],
 ["04 / BACKSTAGE","UNRELEASED","Avant-premières et versions alternatives autorisées. Accès réservé en préparation.",null,null],
 ["05 / ARCHIVE","DIGITAL PASSPORT","Certificats et collections numériques associés aux œuvres. Concept en préparation.",null,null],
 ["06 / COMMUNITY","CREATIVE HOUSE","Rencontres, sessions et résidences. Retrouvez les univers et leurs créateurs.","/ecosysteme","Rencontrer les créateurs"]
] as const;
export default function Club(){return <><PageHero index="CLUB" eyebrow="LTC STUDIOS / MEMBERS CLUB" title="BE PART OF THE STORY." introduction="Une maison indépendante. Des œuvres à découvrir, des savoir-faire à partager et un patrimoine créatif à construire ensemble."/><section className="content-section"><div className="brand-grid">{areas.map(([code,title,desc,href,label])=><article key={code} className="brand-card"><p className="eyebrow">{code}</p><h2>{title}</h2><p>{desc}</p>{href?<Link className="button button--ink" href={href}>{label} →</Link>:<small>En préparation</small>}</article>)}</div></section><section className="content-section content-section--ink"><p className="eyebrow">MEMBER ACCESS</p><h2>Votre espace personnel.</h2><p>Le portail est accessible sur invitation. Les abonnements et avantages exclusifs restent en préparation. Aucun paiement ni engagement demandé.</p><Link className="button button--paper" href="/espace">Mon espace →</Link><p><a href="mailto:ltc.studios.label@gmail.com?subject=LTC%20Club">Contacter LTC Studios ↗</a></p><LaunchInterest topicId="ltc-news" topic="Actualités LTC Studios" newsletter/></section></>;}
