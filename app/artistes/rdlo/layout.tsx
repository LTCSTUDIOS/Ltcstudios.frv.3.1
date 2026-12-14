import type {Metadata} from "next";
import {shareMetadata} from "../../data/share";
export const metadata:Metadata={...shareMetadata("rdlo"),title:"RDLO",icons:{icon:"/icons/rdlo.svg",shortcut:"/icons/rdlo.svg"}};
export default function IdentityLayout({children}:{children:React.ReactNode}){return children;}
