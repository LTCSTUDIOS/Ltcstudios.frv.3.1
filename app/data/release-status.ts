export type ReleaseStatus = "released" | "unreleased" | "unknown";

// La diffusion sur une antenne ne prouve pas une sortie officielle.
export function releaseStatusLabel(status?: ReleaseStatus) {
  if (status === "released") return "RELEASED";
  if (status === "unreleased") return "UNRELEASED";
  return "Non renseigné";
}
