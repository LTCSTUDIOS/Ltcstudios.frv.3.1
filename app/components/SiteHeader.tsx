"use client";
import {useLanguage,LanguagePicker} from "../i18n/Language";
import Link from "next/link";
import Image from "next/image";
import {useUniversePath as usePathname} from "./useUniversePath";
import UniverseController from "./UniverseController";
import HubRemote,{HubRemoteKeys} from "./HubRemote";
import WriteTo from "./WriteTo";
import RadioPlayer from "./RadioPlayer";
import UniverseSignal from "./UniverseSignal";
import {radioRoutes} from "../data/media";
import { primaryNavigation, universeThemes } from "../data/site";

export function SiteHeader() {
 const {t}=useLanguage();

  const pathname = usePathname();
  const universe = universeThemes.find(({ path }) => pathname === path || pathname?.startsWith(path + "/"));
  const links = universe ? [...universe.navigation,{label:"Radio",href:radioRoutes[universe.key]}] : primaryNavigation;
  const navigation=links.map(item=>({...item,label:t(item.label)}));
  return (
    <>
      <a className="skip-link" href="#contenu">{t("Aller au contenu")} </a>
      <header className="site-header" data-universe={universe?.key}>
        <div className="site-header__inner">
          <div className="universe-identity">
            {universe ? (
              <>
                <Link className="wordmark universe-wordmark" key={universe.key} href={universe.path} aria-label={universe.name+" — "+t("Accueil")}>
                  {universe.key==="skylen"? <Image className="skylen-wordmark-image" src="/media/skylen/logo-small.png" width={144} height={69} alt="SKYLEN." priority/> : <span>{universe.name}</span>}
                </Link>
                <Link className="universe-return" href="/" aria-label={t("Quitter cet univers et revenir à LTC Studios")}><span className="universe-return__icon" aria-hidden="true">↖</span><span>LTC STUDIOS</span><span className="universe-return__label" aria-hidden="true"> / HUB</span></Link>
              </>
            ) : (
              <Link className="wordmark" href="/" aria-label={"LTC Studios — "+t("Accueil")}>
                <span>LTC</span> Studios
              </Link>
            )}
          </div>

          <RadioPlayer universe={universe?.key ?? "ltc"} home={pathname === "/"} />

          <nav className="desktop-nav" aria-label={t("Navigation principale")}>
            {navigation.map((item) => (
              <Link key={item.href} href={item.href}>
                {item.label}
              </Link>
            ))}
          </nav>

          <LanguagePicker/>
          <details key={"menu:"+(universe?.key??"ltc")} className="mobile-nav" data-controller={universe?.key??"ltc"}>
            <summary aria-label={t("Ouvrir le menu")}>
              <span>{universe?.key==="skylen"?"REMOTE":universe?.key==="studio"?"CONSOLE":universe?.key==="seaklone"?"ORBIT":universe?.key==="wolfibeat"?"PAD":universe?.key==="rdlo"?"SIGNAL":"REMOTE"}</span>
              <span className="mobile-nav__mark" aria-hidden="true">
                +
              </span>
            </summary>
            <nav aria-label={t("Navigation mobile")}>
              {universe ? <WriteTo identity={universe.key}/> : <HubRemoteKeys/>}
              {universe&&navigation.map((item, index) => (
                <Link key={item.href} href={item.href} onClick={e => e.currentTarget.closest("details")?.removeAttribute("open")}>
                  <span className="menu-index" aria-hidden="true">{universe?.key==="skylen"&&/^CH\d+/.test(item.label)?item.label.slice(2,4):String(index + 1).padStart(2, "0")}.</span>{" "}<span className="menu-label">{universe?.key==="skylen"?item.label.replace(/^CH\d+\s*·\s*/,""):item.label}</span>
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </header>
      {!universe&&<HubRemote/>}
      {universe && <UniverseController key={"controller:"+universe.key} identity={universe.key} navigation={navigation} root={universe.path}/>}
      {universe && <UniverseSignal key={"signal:"+universe.key} universe={universe.key} name={universe.name} /> }
    </>
  );
}
