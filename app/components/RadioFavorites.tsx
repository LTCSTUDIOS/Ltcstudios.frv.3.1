"use client";
import {useSyncExternalStore} from "react";
import {getRadioTracks,radioTracks} from "../data/media";
const key="ltc:radio:favorites:v1";
const event="ltc:radio:favorites-change";
const valid=new Set(radioTracks.map(t=>t.id));
const known=new Set([...valid,...getRadioTracks("laboratory").map(t=>t.id)]);
function subscribe(cb:()=>void){window.addEventListener(event,cb);window.addEventListener("storage",cb);return()=>{window.removeEventListener(event,cb);window.removeEventListener("storage",cb)}}
function snapshot(){try{return localStorage.getItem(key)??"[]"}catch{return "[]"}}
function parse(raw:string,allowed=valid):string[]{try{const a:unknown=JSON.parse(raw);return Array.isArray(a)?[...new Set(a.filter((x):x is string=>typeof x==="string"&&allowed.has(x)))]:[]}catch{return []}}
export function favoriteIds(){return parse(snapshot())}
export function useFavorites(){return parse(useSyncExternalStore(subscribe,snapshot,()=>"[]"))}
export function toggleFavorite(id:string){if(!valid.has(id))return;const ids=parse(snapshot(),known);try{localStorage.setItem(key,JSON.stringify(ids.includes(id)?ids.filter(x=>x!==id):[...ids,id]));window.dispatchEvent(new Event(event))}catch{/* Storage unavailable; do not claim a saved favorite. */}}
export function FavoriteButton({id}:{id:string}){const liked=useFavorites().includes(id);return <button type="button" className="pocket-retune" aria-pressed={liked} aria-label={liked?"Retirer des favoris":"Ajouter aux favoris"} onClick={()=>toggleFavorite(id)}>{liked?"♥":"♡"} {liked?"Favori":"Favori +"}</button>}
