"use server";

import {editionCampaigns} from "../data/edition-campaigns";
import {academyTopic, digitalTopic, newsTopic, parseInterest} from "./model";
import {registerInterest} from "./store";

const allowed = new Set([academyTopic, digitalTopic, newsTopic, ...editionCampaigns
  .filter(c => c.status !== "closed").map(c => c.id)]);

export async function submitLaunchInterest(topic: string, _previous: string, form: FormData) {
  const interest = parseInterest(topic, form, allowed);
  if (!interest) return "Adresse e-mail ou demande invalide.";
  if (form.get("website")) return "Demande prise en compte.";
  try {
    if (await registerInterest(interest) === "saved") return "Demande prise en compte.";
  } catch {
    // Do not leak driver errors, connection details or user data.
  }
  return "Le formulaire est momentanément indisponible. Utilisez le lien e-mail ci-dessous.";
}
