"use client";
import Image from "next/image";
import {useState} from "react";
import type {ProjectCover} from "../data/site";
export default function ResilientArtwork({cover,sizes}:{cover:ProjectCover;sizes:string}){
 const [failed,setFailed]=useState(false);
 if(failed)return <div className="artwork-fallback" role="img" aria-label={cover.alt}>{cover.alt}<br/><small>Visuel momentanément indisponible</small></div>;
 return <Image src={cover.src} alt={cover.alt} width={cover.width} height={cover.height} sizes={sizes} onError={()=>setFailed(true)} unoptimized/>;
}
