"use client";
import {useLanguage} from "../../i18n/Language";
import Link from "next/link";
import {PageHero} from "../../components/Elements";
export default function RDLO(){
 const {t}=useLanguage();
return <><PageHero index="05" eyebrow="RDLO / RAPPEURS DE L’OMBRE" title="Rappeurs de l’ombre." introduction={t("Un univers collectif en construction, consacré à la création musicale et à la scène.")}/><section className="content-section"><h2>RDLO RADIO.</h2><p>{t("Écoutez les titres du collectif.")}</p><Link className="button button--paper" href="/artistes/rdlo/radio">{t("Choisir une fréquence")}</Link></section><section id="contact" className="content-section"><h2>{t("Scène & collaboration.")}</h2><a href="mailto:ltc.studios.label@gmail.com?subject=RDLO%20-%20Contact">{t("Contacter LTC Studios ↗")}</a></section></>;}
