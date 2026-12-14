export const site = {
  name: "LTC Studios",
  domain: "https://www.ltcstudios.fr",
  email: "ltc.studios.label@gmail.com",
  description:
    "Creative House indépendante dédiée à la création artistique, à la production musicale et au développement de catalogues.",
  proposition: "Créer. Produire. Faire durer.",
  longProposition:
    "Créer, produire et faire vivre des actifs musicaux durables.",
};

export const primaryNavigation = [
  { label: "Réservations", href: "/reserver" },
  { label: "Artistes & créatifs", href: "/ecosysteme" },
  { label: "Services", href: "/services" },
  { label: "Catalogue", href: "/projets" },
  { label: "Merch", href: "/merch" },
  { label: "Radio", href: "/radio" },
  { label: "Club", href: "/club" },
  { label: "Résidences", href: "/residences" },
  { label: "Mon espace", href: "/espace" },
  { label: "Contact", href: "/contact" },
];

export const brands = [
  {
    index: "00",
    name: "LTC Studios",
    role: "Creative House",
    description:
      "La structure qui relie création, production, ingénierie du son et développement de catalogues dans une logique indépendante et durable.",
    href: "/ltc-studios",
    cta: "Découvrir la maison",
  },
  {
    index: "01",
    name: "SeaKlone",
    role: "Projet artistique",
    description:
      "Un rap introspectif, mélancolique et cinématique porté par Tom Loup — laboratoire créatif et vitrine artistique de la maison.",
    href: "/marques/seaklone",
    cta: "Écouter les EP",
  },
  {
    index: "02",
    name: "WOLFIBEAT",
    role: "Production musicale",
    description:
      "Des productions originales, émotionnelles et mélodiques, pensées pour les artistes et développées comme un catalogue à long terme.",
    href: "/marques/wolfibeat",
    cta: "Trouver une instru",
  },
  {
    index: "03",
    name: "TOMALAPROD",
    role: "Studio & ingénierie",
    description:
      "Enregistrement, réalisation artistique, mixage et mastering au service d’une intention claire et d’un son qui tient dans le temps.",
    href: "/marques/tom-a-la-prod",
    cta: "Préparer une session",
  },
];

// The existing brands remain independent of the directory of creative collaborators.
export const creativeUniverses = [
  ...brands.slice(1, 2),
  {
    index: "04",
    name: "SKYLEN.",
    role: "Artiste · Beatmaker · Graphiste",
    description: "Musique, création visuelle et collaborations artistiques. Découvrez ses sorties et son univers.",
    href: "/artistes/skylen",
    cta: "Entrer dans l’univers",
  },
  ...brands.slice(2),
  {index:"05",name:"RDLO",role:"Rappeurs de l’ombre",description:"Un projet collectif de création musicale et de scène. Univers en construction.",href:"/artistes/rdlo",cta:"Découvrir le projet"},
];

// Registry: one identity per route, shared infrastructure and independent navigation.
export const universeThemes = [
  { path: "/marques/seaklone", slug: "seaklone", key: "seaklone", name: "SeaKlone",
    navigation: [{label:"Univers",href:"/marques/seaklone"},{label:"Musique",href:"/marques/seaklone/sorties"},{label:"Scène",href:"/marques/seaklone/booking#scene"},{label:"Merch",href:"/merch#seaklone"},{label:"Collab",href:"/marques/seaklone#brief"}] },
  { path: "/artistes/skylen", slug: "skylen", key: "skylen", name: "SKYLEN.",
    navigation: [{label:"CH01 · TV",href:"/artistes/skylen"},{label:"CH02 · Musique",href:"/artistes/skylen/sorties"},{label:"CH04 · Bio",href:"/artistes/skylen#bio"},{label:"CH05 · Photos",href:"/artistes/skylen#photos"},{label:"CH03 · Scène",href:"/artistes/skylen/booking#scene"},{label:"Merch",href:"/merch#skylen"}] },
  { path: "/marques/wolfibeat", slug: "wolfibeat", key: "wolfibeat", name: "WOLFIBEAT",
    navigation: [{label:"Univers",href:"/marques/wolfibeat"},{label:"Beat Store",href:"/marques/wolfibeat/store"},{label:"Productions",href:"/marques/wolfibeat#reperes"},{label:"Sur mesure",href:"/marques/wolfibeat#brief"},{label:"Drum kits & PDF",href:"/marques/wolfibeat#digital"},{label:"Merch",href:"/merch#wolfibeat"}] },
  { path: "/marques/tom-a-la-prod", slug: "tom-a-la-prod", key: "studio", name: "TOMALAPROD",
    navigation: [{label:"Studio",href:"/marques/tom-a-la-prod"},{label:"Réserver",href:"/marques/tom-a-la-prod/reserver"},{label:"Session mobile",href:"/marques/tom-a-la-prod#session-mobile"},{label:"Mix & master",href:"/services#mix"},{label:"Contact",href:"/marques/tom-a-la-prod#brief"}] },
  {path:"/artistes/rdlo",slug:"rdlo",key:"rdlo",name:"RDLO",navigation:[{label:"Univers",href:"/artistes/rdlo"},{label:"Radio",href:"/radio"},{label:"Contact",href:"/artistes/rdlo#contact"}]},
] as const;

export const services = [
  {
    index: "01",
    title: "Production musicale",
    brand: "WOLFIBEAT",
    description:
      "Instrumentaux originaux, composition sur mesure et licences adaptées au projet.",
  },
  {
    index: "02",
    title: "Réalisation artistique",
    brand: "Tom à la Prod",
    description:
      "De la maquette à la version finale : direction, prise de son et cohérence d’ensemble.",
  },
  {
    index: "03",
    title: "Mixage & mastering",
    brand: "Tom à la Prod",
    description:
      "Un traitement précis, musical et adapté aux standards de diffusion actuels.",
  },
  {
    index: "04",
    title: "Développement de catalogue",
    brand: "LTC Studios",
    description:
      "Structuration des œuvres, métadonnées, droits et trajectoires d’exploitation sur le long terme.",
  },
];

export type ProjectCover = {
  src: string;
  alt: string;
  width: number;
  height: number;
};

type ProjectLink = {
  label: string;
  href: string;
};

export type Project = {
  year: string;
  title: string;
  kind: string;
  owner: string;
  description: string;
  details?: string[];
  status?: string;
  cover?: ProjectCover;
  isLatestRelease?: boolean;
  links: ProjectLink[];
};

export const projects: Project[] = [
  {
    year: "2026",
    title: "VIDE",
    kind: "EP",
    owner: "SeaKlone",
    description:
      "Cinq titres autour du manque, de la tension intérieure et de ce qui subsiste quand le bruit retombe.",
    details: ["5 titres", "Sorti le 15 juillet 2026", "Production : Prymus"],
    cover: {
      src: "/media/seaklone/vide-cover.webp",
      alt: "Pochette officielle de l’EP « VIDE » de SeaKlone",
      width: 960,
      height: 960,
    },
    isLatestRelease: true,
    links: [
      {
        label: "Voir le clip",
        href: "https://www.youtube.com/watch?v=MLCAeD6bHSk",
      },
      {
        label: "Écouter le projet",
        href: "https://link.dibsteur.com/SKVIDE",
      },
    ],
  },
  {
    year: "2026",
    title: "FAUX DÉPART",
    kind: "EP",
    owner: "SeaKlone",
    description:
      "Un projet resserré qui transforme l’élan contrarié en point de départ artistique.",
    details: ["5 titres", "Sorti le 1er mai 2026", "SeaKlone × KYLO"],
    cover: { src:"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/95/85/af/9585af01-2d0c-977c-c90f-18bddfe6cc4d/c461383d-df15-4921-9b60-9dcfcfd28360.jpg/592x592bb.webp", alt:"Pochette officielle FAUX DÉPART",width:592,height:592 },
    links: [
      {
        label: "Écouter le projet",
        href: "https://link.dibsteur.com/SKFauxDepart",
      },
    ],
  },
  {
    year: "2026",
    title: "RÉSIDENTS",
    kind: "EP",
    owner: "SeaKlone",
    description:
      "Une collection de morceaux habités par la nuit, le lien et la sensation d’être de passage.",
    details: ["5 titres", "Sorti le 9 mars 2026", "Production : OJEEZ II"],
    cover: { src:"https://is1-ssl.mzstatic.com/image/thumb/Music211/v4/1e/6e/79/1e6e790a-59bf-748d-d426-d75bc72e9cef/b75350df-3e7f-4c31-a59f-a0300257c585.jpg/592x592bf.webp",alt:"Pochette officielle RÉSIDENTS",width:592,height:592 },
    links: [
      {
        label: "Écouter le projet",
        href: "https://link.dibsteur.com/SKResidents",
      },
    ],
  },
  {
    year: "Archives",
    title: ".wav | volume.1",
    kind: "Album instrumental",
    owner: "WOLFIBEAT",
    description:
      "Une tape instrumentale conçue comme un objet physique : studio nocturne, textures analogiques et productions émotionnelles.",
    details: ["Projet inédit", "Volume fondateur", "Catalogue WOLFIBEAT"],
    status: "Non publié",
    cover: {
      src: "/media/wolfibeat/wav-volume-1.webp",
      alt: "Pochette officielle du projet inédit « .wav | volume.1 » de WOLFIBEAT",
      width: 960,
      height: 960,
    },
    links: [
      {
        label: "Écouter les productions",
        href: "https://www.youtube.com/@WOLFIBEAT",
      },
      {
        label: "Licences BeatStars",
        href: "https://wolfibeat.beatstars.com",
      },
    ],
  },
];

export const platformLinks = {
  ltc: [
    {
      label: "Instagram",
      href: "https://www.instagram.com/ltcstudios.fr/",
    },
  ],
  seaklone: [
    {
      label: "Linktree",
      href: "https://linktr.ee/SeaKlone.ltc",
    },
    {
      label: "YouTube",
      href: "https://www.youtube.com/channel/UCZm7S4eZyV3NMcISMAJXOnA",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/seaklone.ltc/",
    },
    {
      label: "Spotify",
      href: "https://open.spotify.com/artist/0n4e6O9n26nrG6kc7fjvrX",
    },
    {
      label: "Apple Music",
      href: "https://music.apple.com/us/artist/seaklone/1640297897",
    },
  ],
  wolfibeat: [
    {
      label: "YouTube",
      href: "https://www.youtube.com/@WOLFIBEAT",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/wolfibeat.ltc/",
    },
    {
      label: "BeatStars",
      href: "https://wolfibeat.beatstars.com",
    },
  ],
};

export const method = [
  {
    index: "01",
    title: "Créer",
    description: "Partir d’une intention forte, pas d’un format à remplir.",
  },
  {
    index: "02",
    title: "Produire",
    description: "Faire converger écriture, son, image et exécution.",
  },
  {
    index: "03",
    title: "Protéger",
    description: "Clarifier les droits, crédits, masters et métadonnées.",
  },
  {
    index: "04",
    title: "Faire durer",
    description: "Construire un catalogue exploitable, lisible et transmissible.",
  },
];
