import {existsSync} from "node:fs";
import path from "node:path";
import PhotoFeed from "./PhotoFeed";
const photos=Array.from({length:5},(_,i)=>"/media/skylen/photos/photo-"+String(i+1).padStart(2,"0")+".webp");
export default function SkylenGallery(){const available=photos.filter(src=>existsSync(path.join(process.cwd(),"public",src)));
return <section id="photos" className="content-section skylen-gallery"><p className="eyebrow">CH05 / PHOTO ARCHIVE</p><h2>Images & expériences.</h2>{available.length?<PhotoFeed identity="SKYLEN." photos={available.map((src,i)=>({src,alt:"SKYLEN. — portrait "+(i+1)}))}/>:<p>Galerie en préparation.</p>}</section>}
