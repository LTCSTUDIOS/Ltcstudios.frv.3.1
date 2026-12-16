"use client";
import {useState} from "react";

export default function Buy(){
  const [state,setState]=useState<"idle"|"loading"|"error">("idle");
  async function start(){
    setState("loading");
    try{
      const response=await fetch("/academy/pdf-test/checkout",{method:"POST"});
      if(!response.ok) throw new Error();
      const {url}=await response.json();
      window.location.assign(url);
    }catch{setState("error")}
  }
  return <>
    <button className="button button--ink" disabled={state==="loading"} onClick={start}>
      {state==="loading"?"Ouverture de Stripe…":"Tester l’achat →"}
    </button>
    {state==="error" && <p role="alert">Stripe est indisponible. Réessayez plus tard.</p>}
  </>;
}
