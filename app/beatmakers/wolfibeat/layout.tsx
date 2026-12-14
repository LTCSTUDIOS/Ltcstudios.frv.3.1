import type {Metadata} from "next";
import {shareMetadata} from "../../data/share";
export const metadata:Metadata={...shareMetadata("wolfibeat"),title:"WOLFIBEAT",icons:{icon:"/icons/wolfibeat.svg",shortcut:"/icons/wolfibeat.svg"}};
export default function IdentityLayout({children}:{children:React.ReactNode}){return children;}
