import type {Metadata} from "next";
import {shareMetadata} from "../../data/share";
export const metadata:Metadata={...shareMetadata("skylen"),title:"SKYLEN.",icons:{icon:"/icons/skylen.svg",shortcut:"/icons/skylen.svg"}};
export default function IdentityLayout({children}:{children:React.ReactNode}){return children;}
