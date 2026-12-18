"use client";
import {createContext,useContext,useEffect,useSyncExternalStore,type ReactNode} from "react";
import {useUniversePath} from "../components/useUniversePath";
import messages from "./messages.json";

type Locale = "fr" | "en" | "es";
const key = "ltc.language";
const names = {fr:"Français",en:"English",es:"Español"};
const valid = (x: string | null): x is Locale => x === "fr" || x === "en" || x === "es";
const Language = createContext<{locale: Locale; choose: (next: Locale)=>void; enabled:boolean}>({
  locale:"fr", choose:()=>{}, enabled:false,
});

let memory: Locale | undefined;
function read(): Locale {
  if (memory) return memory;
  try {
    const stored = localStorage.getItem(key);
    if (valid(stored)) return stored;
  } catch { /* Storage is optional. */ }
  return "fr";
}
function subscribe(update:()=>void) {
  window.addEventListener("ltc:language",update);
  return ()=>window.removeEventListener("ltc:language",update);
}
function choose(next: Locale) {
  memory = next;
  try { localStorage.setItem(key,next) } catch { /* Keep the in-memory choice. */ }
  window.dispatchEvent(new Event("ltc:language"));
}

export function LanguageProvider({children}:{children:ReactNode}) {
  const path = useUniversePath();
  const enabled = !/^\/(espace|admin|api)(\/|$)/.test(path);
  const choice = useSyncExternalStore(subscribe,read,():Locale=>"fr");
  const locale = enabled ? choice : "fr";
  useEffect(()=>{ document.documentElement.lang = locale },[locale]);
  return <Language.Provider value={{locale,choose,enabled}}>{children}</Language.Provider>;
}

const catalog: Record<string,string[]> = messages;
export function useLanguage() {
  const context = useContext(Language);
  function t(source:string) {
    if (context.locale === "fr") return source;
    const prefix = source.match(/^CH\d+ · /)?.[0] ?? "";
    const pair = catalog[source.slice(prefix.length)];
    return Array.isArray(pair) ? prefix + pair[context.locale === "en" ? 0 : 1] : source;
  }
  return {...context,t};
}

export function Copy({text}:{text:string}) {
  const {locale,t} = useLanguage();
  return <span lang={locale}>{t(text)}</span>;
}

export function LanguagePicker() {
  const {locale,choose,enabled,t} = useLanguage();
  if (!enabled) return null;
  return <label className="site-language">
    <span aria-hidden="true">{locale.toUpperCase()}</span>
    <svg width="9" height="6" viewBox="0 0 9 6" aria-hidden="true">
      <path d="m1 1 3.5 3.5L8 1" fill="none" stroke="currentColor" strokeWidth="1.4"/>
    </svg>
    <select aria-label={t("Langue du site")} value={locale}
      onChange={event=>{const next=event.target.value;if(valid(next))choose(next)}}>
      {Object.entries(names).map(([code,name])=>
        <option key={code} lang={code} value={code}>{name}</option>)}
    </select>
  </label>;
}

export function Content({children}:{children:ReactNode}) {
  const {locale,t} = useLanguage();
  const path = useUniversePath();
  const mixed = locale !== "fr" && !["/services","/clips","/artistes/rdlo"].includes(path);
  return <>
    {mixed && <div className="language-note" role="status">{t("Certains contenus restent en français.")}</div>}
    <main id="contenu" lang={mixed ? "fr" : locale}>{children}</main>
  </>;
}


export function LocalNav({children,label,className}:{children:ReactNode;label:string;className:string}) {
  const {locale,t}=useLanguage();
  return <nav className={className} aria-label={t(label)} lang={locale}>{children}</nav>;
}
