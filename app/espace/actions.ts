"use server";

import { redirect } from "next/navigation";
import { available, identify, session } from "./access";

export async function signIn(data: FormData) {
  const member = available() && identify(String(data.get("invitation") ?? "").trim());
  if (!member) redirect("/espace?acces=refuse");
  const saved = await session();
  saved.id = member.id;
  saved.digest = member.digest;
  await saved.save();
  redirect("/espace");
}

export async function signOut() {
  if (available()) (await session()).destroy();
  redirect("/espace");
}
