// Campaign concepts only. Do not treat expressions of interest as paid orders.
export type EditionCampaign = {id:string;universe:string;title:string;description:string;target:number|null;confirmedUnits:number|null;status:"preparation"|"interest"|"preorder"|"closed"};
export const editionCampaigns: EditionCampaign[] = [
 {id:"ltc-founding-001",universe:"ltc",title:"FOUNDING EDITION / 001",description:"Première édition textile de la maison. Fabrication responsable, prototype et fournisseur à valider.",target:null,confirmedUnits:null,status:"preparation"},
 {id:"seaklone-residents-cd",universe:"seaklone",title:"RÉSIDENTS — CD",description:"CD artisanal numéroté en continu, sans édition datée. Prochain lot : 15 exemplaires. Ouverture des commandes après validation des conditions de vente et de fabrication.",target:15,confirmedUnits:null,status:"preparation"},
 {id:"seaklone-faux-depart-cd",universe:"seaklone",title:"FAUX DÉPART — CD",description:"Édition physique artisanale. Licence de reproduction physique à vérifier.",target:null,confirmedUnits:null,status:"preparation"},
 {id:"seaklone-vide-cd",universe:"seaklone",title:"VIDE — CD",description:"Édition physique artisanale. Accord de reproduction physique à confirmer.",target:null,confirmedUnits:null,status:"preparation"},
];
export function campaignProgress(target:number|null,confirmedUnits:number|null):number|null{
 if(target===null||confirmedUnits===null||!Number.isSafeInteger(target)||target<=0||!Number.isSafeInteger(confirmedUnits)||confirmedUnits<0)return null;
 return Math.min(100,Math.round(confirmedUnits/target*100));
}
