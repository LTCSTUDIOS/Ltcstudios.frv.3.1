export const collections={
  mix:"Les bases du mixage",
  voix:"L’enregistrement vocal",
  map:"La mise à plat",
  ecriture:"L’écriture et le placement rythmique",
  fender:"Fender Studio — Tips & Tricks",
  production:"Production musicale et beatmaking"
} as const;

type Resource={
  id:string; title:string; collection:keyof typeof collections;
  version:number; pages:number; language:"fr"; summary:string;
  chapters:readonly (readonly [string,string])[];
} & ({access:"free"; file:`/academy/${string}.pdf`}|{access:"test"; productId:string});

export const beforeMix={
  id:"avant-le-mix",title:"Avant le mix",collection:"mix",version:1,
  pages:1,language:"fr",access:"free",file:"/academy/avant-le-mix.pdf",
  summary:"Préparer une livraison de pistes que l’ingénieur du son pourra ouvrir, recaler et écouter dans un autre logiciel.",
  chapters:[
      ["Conserver l’intention","Exportez une écoute témoin du morceau tel que vous l’entendez. Repérez un passage dont l’équilibre, la texture ou le placement de voix doit guider le mix."],
      ["Aligner les pistes","Exportez chaque piste à partir du même point de départ, à la fréquence du projet. Gardez les silences initiaux et laissez finir les queues de réverbération."],
      ["Identifier les prises","Nommez clairement lead, doubles, adlibs et instruments. Si un effet fait partie de l’interprétation, fournissez la voix avec cet effet ainsi qu’une version sèche disponible."],
      ["Vérifier la livraison","Réimportez les fichiers dans une session vide. Écoutez le début et la fin, vérifiez l’alignement avec le témoin et joignez le tempo ainsi que vos priorités de mix."]
    ]
} as const satisfies Resource;

export const listening={
  id:"ecouter-un-mix",title:"Écouter un mix",collection:"mix",version:1,
  pages:1,language:"fr",access:"test",productId:"academy-listening-v1",
  summary:"Trois exercices pour repérer les déséquilibres de volume, écouter en mono et formuler un retour précis.",
  chapters:[["Volume","Repérer les déséquilibres"],["Mono","Comparer les écoutes"],["Retour","Formuler une demande précise"]]
} as const satisfies Resource;

export const resources:readonly Resource[]=[beforeMix,listening];
export const published=resources.filter(r=>r.access==="free");
