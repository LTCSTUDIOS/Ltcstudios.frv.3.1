import PhotoFeed, {type FeedPhoto} from "./PhotoFeed";

const residence = "/media/residences/madrid";
// Explicit list: only images already published in the residence journal.
// No automatic scanning or publication of private media.
const portrait: FeedPhoto = {src: residence + "/portraits/micro.webp", alt: "Tom Loup au micro pendant la résidence", caption: "Tom Loup · Résidence artistique, décembre 2026"};
const arrangement: FeedPhoto = {src: residence + "/production/arrangement.webp", alt: "Construction d’une instrumentale sur le portable", caption: "Production en résidence"};
const studio: FeedPhoto = {src: residence + "/studio/prise-voix.webp", alt: "Micro et session multipiste du studio mobile", caption: "Prise de voix en résidence"};
const galleries = {
  wolfibeat: {identity: "WOLFIBEAT", photos: [portrait, arrangement], title: "Derrière les productions."},
  seaklone: {identity: "SeaKlone", photos: [portrait], title: "Images de création."},
  studio: {identity: "Tom à la Prod", photos: [portrait, studio, arrangement], title: "Dans le studio."},
} satisfies Record<string, {identity:string; photos:FeedPhoto[]; title:string}>;

export default function IdentityGallery({universe}:{universe:keyof typeof galleries}) {
  const {identity,photos,title} = galleries[universe];
  return <section id="photos" className="content-section" aria-label={"Photographies — "+identity}>
    <p className="eyebrow">{identity} / PHOTO ARCHIVE</p>
    <h2>{title}</h2>
    <PhotoFeed identity={identity} photos={photos}/>
  </section>;
}
