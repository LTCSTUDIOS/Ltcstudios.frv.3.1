import type {Metadata} from "next";
import {shareMetadata} from "../../data/share";
export const metadata:Metadata={...shareMetadata("studio"),title:"TOMALAPROD",icons:{icon:"/icons/studio.svg",shortcut:"/icons/studio.svg"}};
export default function IdentityLayout({children}:{children:React.ReactNode}){return children;}
