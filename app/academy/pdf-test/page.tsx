import {listening} from "../../data/academy";
import styles from "../../components/carnet.module.css";
import Buy from "./Buy";
import {product} from "./checks";
import {config} from "./server";
import {notFound} from "next/navigation";

export const dynamic="force-dynamic";
export const metadata={title:"Écouter un mix · Démo",robots:{index:false,follow:false}};

export default async function Demo({searchParams}:{searchParams:Promise<{cancel?:string}>}){
  if(process.env.VERCEL_ENV==="production") notFound();
  return <section className={styles.cover}>
    <div><p>LTC Academy / Fiche pratique 01</p><h1>{listening.title}.</h1>
      <p>{listening.summary}</p>
      <p>PDF · {listening.pages} page · Français · v{listening.version}</p></div>
    <aside><p>Stripe en mode test</p><h2>{product.amount/100} € fictifs</h2>
      <p>Aucun débit réel. Utilisez uniquement une carte de test. Après validation, téléchargez la fiche sous 15 minutes dans ce navigateur.</p>
      {(await searchParams).cancel==="1" && <p role="status">Paiement interrompu. Vous pouvez recommencer.</p>}
      {config()?<Buy/>:<p>Le paiement de démonstration est désactivé sur cette version.</p>}
    </aside>
  </section>;
}
