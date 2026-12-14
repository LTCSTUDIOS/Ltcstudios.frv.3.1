import Image from "next/image";
import {existsSync} from "node:fs";
import path from "node:path";
const photos=Array.from({length:5},(_,i)=>"/media/skylen/photos/photo-"+String(i+1).padStart(2,"0")+".webp");
export default function SkylenGallery(){const available=photos.filter(src=>existsSync(path.join(process.cwd(),"public",src)));
return <section id="photos" className="content-section skylen-gallery"><p className="eyebrow">CH05 / PHOTO ARCHIVE</p><h2>Images & expériences.</h2>{available.length?<div className="skylen-gallery-grid">{available.map((src,i)=><a key={src} href={src} target="_blank" rel="noopener"><Image src={src} width={960} height={960} alt={"SKYLEN. — portrait "+(i+1)} sizes="(max-width: 600px) 45vw, 240px"/></a>)}</div>:<p>Galerie en préparation.</p>}</section>}
