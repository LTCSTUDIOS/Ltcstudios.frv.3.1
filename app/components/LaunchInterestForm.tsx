"use client";

import {useActionState, useId} from "react";

export default function LaunchInterestForm({action, newsletter}: {
  action: (previous: string, data: FormData) => Promise<string>;
  newsletter: boolean;
}) {
  const id = useId();
  const [message, dispatch, pending] = useActionState(action, "");
  return <form action={dispatch}>
    <p><label htmlFor={id}>Adresse e-mail</label>{" "}
      <input id={id} type="email" name="email" autoComplete="email" maxLength={254} required/></p>
    <div hidden><label>Site web<input name="website" tabIndex={-1} autoComplete="off"/></label></div>
    {!newsletter && <p><label><input type="checkbox" name="news" value="yes"/> Je souhaite aussi recevoir les actualités LTC Studios.</label></p>}
    <button className="button button--ink" disabled={pending}>{pending ? "Envoi…" : newsletter ? "M’inscrire aux actualités" : "M’avertir à l’ouverture"}</button>
    <p role="status">{message}</p>
  </form>;
}
