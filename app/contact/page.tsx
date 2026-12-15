import type { Metadata } from "next";
import ContactDirectory from "./ContactDirectory";
export const metadata: Metadata = {
 title:"Contact",
 description:"Contactez LTC Studios pour un projet musical, une production, une session studio, une invitation artistique ou un partenariat.",
 alternates:{canonical:"/contact"},
};
export default function ContactPage(){return <ContactDirectory/>}
