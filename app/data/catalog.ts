import artwork from "./artwork.json";
import {projects} from "./site";
import tracks from "./seaklone-tracks.json";
import {singles,skylenAlternatives} from "./skylen";

export type Work={title:string;artist:string;id:string;cover?:string;year?:string;info?:string;credits?:string;links:Record<string,string>;titles?:string[];radioId?:string};
  const albumUrls = ["https://music.apple.com/us/album/vide-feat-prod-prymus-ep/6780505570","https://music.apple.com/us/album/faux-d%C3%A9part-ep/1893363039","https://music.apple.com/us/album/r%C3%A9sidents-feat-prod-by-ojeez-ii-ep/1880414360"];
  // Release links from each official Dibsteur SmartLink (checked 2026-12-15).
  // External services use direct links; the Apple and Spotify embeds remain opt-in.
  const platformDestinations = {
    "VIDE": [
      {provider:"spotify",url:"https://open.spotify.com/album/57iaJXHFXBzGLpltpy7f8a"},
      {provider:"deezer",url:"https://www.deezer.com/album/1006178321"},
      {provider:"amazon",url:"https://music.amazon.com/albums/B0H5CSTNCM"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_lH_spxB7EUe0P8j305bHM9QoKLy1hgvCg"},
      {provider:"tidal",url:"https://tidal.com/album/533637556/u"},
      {provider:"soundcloud",url:"https://on.soundcloud.com/zlVQWlJqz9dMA7EBs1"}
    ],
    "FAUX DÉPART": [
      {provider:"spotify",url:"https://open.spotify.com/album/73Q1jKDyOACiAYs1RleFPT"},
      {provider:"deezer",url:"https://www.deezer.com/album/961407441"},
      {provider:"amazon",url:"https://music.amazon.fr/albums/B0GX78XCLX"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_kHGKzp30J70nApmY5lwAuU99QL45P2bN4"},
      {provider:"tidal",url:"https://tidal.com/album/515875388/u"},
      {provider:"soundcloud",url:"https://linktw.in/ArjiCZ"}
    ],
    "RÉSIDENTS": [
      {provider:"spotify",url:"https://open.spotify.com/album/776vxYKF71Je7ecBkpV6dW"},
      {provider:"deezer",url:"https://www.deezer.com/album/928114681"},
      {provider:"amazon",url:"https://music.amazon.fr/albums/B0GQCW6BXP"},
      {provider:"youtubeMusic",url:"https://music.youtube.com/playlist?list=OLAK5uy_mMxMl2M6OIKSk_L3bGw7-K2oTlQafY5gw"},
      {provider:"tidal",url:"https://tidal.com/album/502588038/u"},
      {provider:"soundcloud",url:"https://on.soundcloud.com/Ax4IDEzTFaKToeTifW"}
    ]
  } as const;
const labels={spotify:"Spotify",amazon:"Amazon Music",apple:"Apple Music",deezer:"Deezer",youtubeMusic:"YouTube Music",tidal:"TIDAL",soundcloud:"SoundCloud"};
export const seaAlbums:Work[]=projects.filter(p=>p.owner==="SeaKlone"&&Object.hasOwn(platformDestinations,p.title)).map((p,i)=>{
 const songs=tracks.filter(t=>t.ep&&t.release===p.title);
 const destinations=platformDestinations[p.title as keyof typeof platformDestinations];
 return {id:destinations.find(d=>d.provider==="spotify")!.url.split("/").pop()!,title:p.title,artist:"SeaKlone",year:p.year,info:p.description,credits:p.title==="FAUX DÉPART"?"Production : KYLO · Prise de son, mixage et mastering : Tom à la Prod · Label : LTC Studios":undefined,cover:p.cover?.src,titles:songs.map(t=>t.title),links:{
 "Apple Music":albumUrls[i].replace("/us/","/fr/"),...Object.fromEntries(destinations.map(d=>[labels[d.provider],d.url])),
 "Toutes les plateformes":p.links.find(l=>l.label==="Écouter le projet")!.href}};
});
export const seaSongs:Work[]=tracks.filter(t=>!t.ep).map(t=>{
 const id=new URL(t.url).searchParams.get("i")!;
 const meta=(artwork as Record<string,{artist?:string}>)[id];
 return {id,title:t.title,artist:meta?.artist||"SeaKlone",year:t.year,cover:meta?"/api/artwork/"+id:undefined,links:{"Apple Music":t.url}};
});
export const skySongs:Work[]=singles.map(([title,id])=>({id,title,artist:"SKYLEN.",cover:"/api/artwork/"+id,links:{Spotify:"https://open.spotify.com/album/"+id,...Object.fromEntries(skylenAlternatives(id).map(d=>[labels[d.provider],d.url.replace("/us/","/fr/")]))}}));

