import type {Metadata} from "next";
import {shareMetadata} from "../../data/share";
export const metadata:Metadata={...shareMetadata("seaklone"),title:"SeaKlone",icons:{icon:"/icons/seaklone.svg",shortcut:"/icons/seaklone.svg"}};
export default function IdentityLayout({children}:{children:React.ReactNode}){return children;}
