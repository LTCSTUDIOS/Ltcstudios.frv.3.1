import Image from "next/image";
import type { RadioUniverse } from "../data/media";

const signatures = {
  rdlo: {code:"05 / SHADOW FREQUENCY",line:"RAPPEURS DE L’OMBRE",symbols:"05 / 00 / 05"},
  studio: { code: "03 / AUDIO SYSTEM", line: "SIGNAL RECOVERED", symbols: "0101 1100 0011 1010 0110 1001" },
  seaklone: { code: "01 / SEA PRESSURE", line: "L’ŒIL DU CYCLONE", symbols: "01 · 03 · 09 · 27 · 81" },
  skylen: { code: "04 / CREATIVE FRAME", line: "SKYLEN THE CREATOR", symbols: "FRAME 01 / CUT 02 / TAKE 03" },
  wolfibeat: { code: "02 / WOLF FREQUENCY", line: "INSTINCT / SOUND", symbols: "02 · 44 · 88 · 176" },
} as const;

export default function UniverseSignal({ universe, name }: { universe: Exclude<RadioUniverse,"ltc">; name:string }) {
  const identity=signatures[universe];
  return <div className="universe-signal" data-signal={universe} aria-hidden="true">
    <div className="universe-signal__texture"/>
    <div className="studio-deconstruct" data-origin={universe}><strong>LTC STUDIOS</strong><span>{identity.symbols}</span></div>
    <div className="universe-signal__copy"><small>{identity.code}</small>{universe==="skylen"?<Image className="skylen-signal-logo" src="/media/skylen/logo-small.png" width={144} height={69} alt="" priority/>:<strong>{name}</strong>}<span>{identity.line}</span></div>
    <div className="universe-signal__numbers">{Array.from({length:6},(_,i)=><span key={i}>{identity.symbols}</span>)}</div>
  </div>;
}
