"use client";
import {useState,type FormEvent} from "react";
import {site} from "../data/site";
import styles from "../components/carnet.module.css";

export default function ClientRequest(){
  const [draft,setDraft]=useState("");
  function prepare(e:FormEvent<HTMLFormElement>){
    e.preventDefault();
    const data=new FormData(e.currentTarget);
    const body=["Demande d’inscription client LTC", "Nom ou pseudo : "+data.get("name"),"Email de réponse : "+data.get("email")].join("\n");
    setDraft("mailto:"+site.email+"?subject="+encodeURIComponent("Inscription client LTC")+"&body="+encodeURIComponent(body));
  }
  return <details>
    <summary>Demander une inscription client</summary>
    <p>Le studio vérifie votre demande avant de vous inviter. Ne transmettez aucun mot de passe ni fichier privé.</p>
    <form method="post" className={styles.inputs} onSubmit={prepare} onChange={()=>setDraft("")}>
      <label>Nom ou pseudo<input name="name" required maxLength={80} autoComplete="nickname" pattern={".*\\S.*"}/></label>
      <label>Email de réponse<input name="email" type="email" required maxLength={180} autoComplete="email"/></label>
      <button className="button button--paper">Préparer la demande</button>
      {draft&&<p role="status"><a href={draft}>Ouvrir ma messagerie →</a> Envoyez ensuite le message. Aucun compte n’est créé à cette étape.</p>}
    </form>
  </details>
}
