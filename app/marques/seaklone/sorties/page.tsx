import Link from "next/link";
import {seaAlbums,seaSongs} from "../../../data/catalog";
import {Library} from "../../../components/OfficialMusic";
import s from "../../../components/carnet.module.css";

export const metadata = {title:"SeaKlone · Toutes les sorties",alternates:{canonical:"/artistes/seaklone/sorties"}};
export default function Releases(){
 return <section className={s.journal}><Link href="/SeaKlone">← SeaKlone</Link><h1>Toutes les sorties</h1>
 <Library items={[...seaAlbums,...seaSongs]}/></section>
}
