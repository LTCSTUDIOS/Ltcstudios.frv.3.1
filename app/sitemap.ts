import type { MetadataRoute } from "next";
import { site } from "./data/site";

export const dynamic = "force-static";

const routes = [
  "",
  "/ltc-studios",
  "/marques",
  "/artistes/seaklone",
  "/beatmakers/wolfibeat",
  "/ingenieurs-son/tom-a-la-prod",
  "/services",
  "/clips",
  "/merch",
  "/radio",
  "/artistes/skylen/radio",
  "/artistes/skylen/dvd",
  "/artistes/seaklone/videos",
  "/artistes/rdlo/videos",
  "/ingenieurs-son/tom-a-la-prod/videos",
  "/artistes/seaklone/radio",
  "/beatmakers/wolfibeat/radio",
  "/ingenieurs-son/tom-a-la-prod/radio",
  "/artistes/rdlo/radio",
  "/artistes/rdlo",
  "/club",
  "/beatmakers/wolfibeat/store",
  "/projets",
  "/contact",
  "/projets/vide",
  "/residences",
  "/academy",
  "/booking",
  "/artistes/skylen",
  "/artistes/skylen/sorties",
  "/artistes/seaklone/sorties",
  "/reserver",
  "/ecosysteme",
  "/mentions-legales",
  "/confidentialite",
];

export default function sitemap(): MetadataRoute.Sitemap {
  return routes.map((route) => ({
    url: `${site.domain}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/marques/") ? 0.8 : 0.7,
  }));
}
