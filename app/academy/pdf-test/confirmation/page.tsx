import {notFound} from "next/navigation";
import styles from "../../../components/carnet.module.css";
import {access,path} from "../server";
import Refresh from "./Refresh";

export const metadata={title:"Suivi de la démonstration",robots:{index:false,follow:false}};
export default async function Confirmation({searchParams}:{searchParams:Promise<{order?:string}>}){
  const {order}=await searchParams;
  const grant=await access(order);
  if(!grant) notFound();
  return <section className={styles.cover}>
    <div><p>LTC Academy / Démonstration</p><h1>Écouter un mix.</h1></div>
    <aside>{grant.active ? <>
      <h2>Paiement test confirmé.</h2>
      <p>Votre accès expire à {new Date(grant.expires_at).toLocaleTimeString("fr-FR",{timeZone:"Europe/Paris"})} (Paris).</p>
      <a className="button button--ink" href={path+"/download?order="+order} download>Télécharger le PDF ↓</a>
    </> : grant.expires_at ? <p>Votre accès a expiré.</p> : <>
      <p role="status">En attente de la confirmation de Stripe. Gardez cette page ouverte.</p>
      <Refresh/>
    </>}</aside>
  </section>;
}
