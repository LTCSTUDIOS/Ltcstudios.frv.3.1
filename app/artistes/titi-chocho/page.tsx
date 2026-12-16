import type {Metadata} from "next";
import Link from "next/link";
import {Stage} from "../../components/Stage";

export const metadata:Metadata={
  title:"Atelier artiste · Titi Chocho",
  robots:{index:false,follow:false}
};

// Unlisted design draft. No artist biography, credits, representation or availability
// is asserted here. Name, media and publication require artist/founder approval.
export default function ArtistDraft(){
 return <Stage className="content-section content-section--ink">
   <div style={{maxWidth:"70rem",margin:"0 auto",display:"grid",gridTemplateColumns:"repeat(auto-fit,minmax(min(100%,290px),1fr))",alignItems:"center",gap:"clamp(2rem,7vw,6rem)",minHeight:"55vh"}}>
     <div>
       <p className="eyebrow">ATELIER / PROTOTYPE / NON INDEXÉ</p>
       <h1 style={{fontSize:"clamp(3rem,9vw,7rem)",lineHeight:".95",overflowWrap:"anywhere"}}>Titi<br/>Chocho.</h1>
       <p>Nom de travail. Identité artistique et contenus à construire ensemble.</p>
       <Link href="/" className="text-link">Retour à LTC Studios ↗</Link>
     </div>
     <div aria-label="Concept de boîtier d’archives" style={{perspective:"900px",padding:"1rem"}}>
       <div style={{transform:"rotateY(-10deg) rotateX(5deg)",transformStyle:"preserve-3d",background:"linear-gradient(145deg,#282b31,#0b0c0f)",border:"1px solid #81858c",borderRadius:"6px",padding:"1.2rem",boxShadow:"12px 12px 0 #17191d, 16px 16px 0 #08090b, 24px 28px 40px #0008"}}>
         <p style={{color:"#bec3cc",fontSize:".7rem",letterSpacing:".2em"}}>ARCHIVE / 01</p>
         <div style={{aspectRatio:"16/10",display:"grid",placeItems:"center",border:"1px solid #646972",background:"repeating-linear-gradient(0deg,#15181e 0px,#15181e 2px,#111318 3px,#111318 5px)",color:"#aeb5bf",textAlign:"center",padding:"1rem"}}>
           <span>VISUELS AUTHENTIQUES<br/>À SÉLECTIONNER</span>
         </div>
         <p style={{marginBottom:0,color:"#d5d9de"}}>Musique · Images · Scène</p>
       </div>
     </div>
   </div>
   <div style={{maxWidth:"70rem",margin:"2rem auto 0",borderTop:"1px solid #666",paddingTop:"1rem"}}>
     <h2>Univers en préparation.</h2>
     <p>Cette maquette attend les photographies, le catalogue, les crédits et la validation de l’artiste. Aucun booking ni morceau n’est proposé à ce stade.</p>
   </div>
 </Stage>
}
