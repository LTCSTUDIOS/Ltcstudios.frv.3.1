import s from "./studio-inventory.module.css";
import PhotoFeed, {type FeedPhoto} from "./PhotoFeed";

const residence = "/media/residences/madrid";
// Explicit list: published residence imagery and portraits selected by the artist.
// No automatic scanning or publication of private media.
const portrait: FeedPhoto = {src: residence + "/portraits/micro.webp", alt: "Tom Loup au micro pendant la résidence", caption: "Tom Loup · Résidence artistique, décembre 2026"};
const arrangement: FeedPhoto = {src: residence + "/production/arrangement.webp", alt: "Construction d’une instrumentale sur le portable", caption: "Production en résidence"};
const studio: FeedPhoto = {src: residence + "/studio/prise-voix.webp", alt: "Micro et session multipiste du studio mobile", caption: "Prise de voix en résidence"};
const seaPortrait: FeedPhoto = {src: "/media/identites/seaklone-ascenseur.webp", alt: "SeaKlone en veste de cuir devant le miroir d’un ascenseur", caption: "SeaKlone · Autoportrait"};
const wolfPortrait: FeedPhoto = {src: "/media/identites/wolfibeat-capuche.webp", alt: "WOLFIBEAT sous une capuche verte, le regard masqué", caption: "WOLFIBEAT · Capuche verte"};
const galleries = {
  wolfibeat: {identity: "WOLFIBEAT", photos: [wolfPortrait, arrangement], title: "Derrière les productions."},
  seaklone: {identity: "SeaKlone", photos: [seaPortrait], title: "Autoportrait."},
  studio: {identity: "Tom à la Prod", photos: [portrait, studio], title: "Au micro et derrière la console."},
} satisfies Record<string, {identity:string; photos:FeedPhoto[]; title:string}>;

export default function IdentityGallery({universe}:{universe:keyof typeof galleries}) {
  const {identity,photos,title} = galleries[universe];
  return <section id="photos" className={"content-section"+(universe==="studio"?" "+s.photo:"")} aria-label={"Photographies — "+identity}>
    <p className="eyebrow">{identity} / PHOTO ARCHIVE</p>
    <h2>{title}</h2>
    <PhotoFeed identity={identity} photos={photos}/>
  </section>;
}
