"use client";
import {usePathname} from "next/navigation";
import aliases from "../data/aliases.json";
const paths = new Map(Object.entries(aliases).map(([name,path])=>[name.toLowerCase(),path]));
export function useUniversePath(){
  const path=usePathname();
  return paths.get(path.toLowerCase()) ?? path;
}
