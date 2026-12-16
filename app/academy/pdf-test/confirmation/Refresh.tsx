"use client";
import {useRouter} from "next/navigation";
import {useEffect} from "react";

export default function Refresh(){
  const router=useRouter();
  useEffect(()=>{
    const timer=setInterval(()=>router.refresh(),3000);
    const stop=setTimeout(()=>clearInterval(timer),60000);
    return ()=>{clearInterval(timer);clearTimeout(stop)};
  },[router]);
  return <button className="button button--ink" onClick={()=>router.refresh()}>Vérifier à nouveau</button>;
}
