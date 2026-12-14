import type {Metadata} from "next";
export const shareProfiles={
 ltc:{name:"LTC STUDIOS",role:"CREATIVE HOUSE",description:"Création musicale, artistes et ingénierie du son.",path:"/",bg:"#f0eee6",fg:"#151515",accent:"#f0ca00"},
 skylen:{name:"SKYLEN.",role:"ARTISTE / SKY TV",description:"Musique, images et univers SKYLEN.",path:"/artistes/skylen",bg:"#000000",fg:"#ffffff",accent:"#d0d0d0"},
 seaklone:{name:"SeaKlone",role:"ARTISTE / CYCLONE",description:"Rap, discographie et univers SeaKlone.",path:"/artistes/seaklone",bg:"#101b2d",fg:"#e6effc",accent:"#9fbfe6"},
 wolfibeat:{name:"WOLFIBEAT",role:"BEATMAKER / PRODUCER",description:"Instrumentales, licences et compositions originales.",path:"/beatmakers/wolfibeat",bg:"#24282b",fg:"#f3f1e7",accent:"#e2d6a9"},
 studio:{name:"TOMALAPROD",role:"RECORD / MIX / MASTER",description:"Studio, enregistrement, mixage et mastering.",path:"/ingenieurs-son/tom-a-la-prod",bg:"#050d08",fg:"#d9ffe4",accent:"#77ff9e"},
 rdlo:{name:"RDLO",role:"RAPPEURS DE L’OMBRE",description:"Découvrez le collectif RDLO.",path:"/artistes/rdlo",bg:"#151618",fg:"#eee",accent:"#bfc0c3"}
} as const;
export type ShareKey=keyof typeof shareProfiles;
export function shareMetadata(key:ShareKey):Metadata{
 const p=shareProfiles[key],image="/api/share/"+key;
 return {description:p.description,openGraph:{type:"website",siteName:"LTC Studios",title:p.name,description:p.description,url:p.path,images:[{url:image,width:1200,height:630,alt:p.name}]},twitter:{card:"summary_large_image",title:p.name,description:p.description,images:[image]}};
}
