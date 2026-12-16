import LaunchInterestForm from "./LaunchInterestForm";
import {submitLaunchInterest} from "../launch/actions";
import {launchEnabled} from "../launch/store";
import {site} from "../data/site";

export default function LaunchInterest({topic,topicId,newsletter=false}:{topic:string;topicId:string;newsletter?:boolean}){
  const subject = newsletter ? "[LTC ACTUALITÉS] Inscription" : "[LTC ALERTE] "+topic;
  const body = newsletter
    ? "Bonjour LTC Studios,\n\nJe souhaite recevoir les actualités et annonces de lancement de LTC Studios par e-mail. Je comprends que je peux retirer mon accord en vous contactant.\n\nMerci."
    : "Bonjour LTC Studios,\n\nJe souhaite être informé(e) par e-mail de la disponibilité de : "+topic+".\nCette demande est gratuite, sans commande, sans paiement et sans engagement.\n\nMerci.";
  return <div style={{marginBlock:"1rem"}}>
    {launchEnabled() && <LaunchInterestForm action={submitLaunchInterest.bind(null, topicId)} newsletter={newsletter}/>}
    <a className="button button--ink" href={"mailto:"+site.email+"?subject="+encodeURIComponent(subject)+"&body="+encodeURIComponent(body)}>{launchEnabled()?"Envoyer plutôt un e-mail":newsletter?"Demander l’inscription aux actualités":"M’avertir à l’ouverture"} ↗</a>
    <p><small>Ouvre un e-mail prérempli à envoyer vous-même. {newsletter?"Demande d’inscription, sans confirmation automatique.":"Manifestation d’intérêt, sans réservation de stock ni engagement."} Retrait possible par e-mail à {site.email}.</small></p>
  </div>;
}
