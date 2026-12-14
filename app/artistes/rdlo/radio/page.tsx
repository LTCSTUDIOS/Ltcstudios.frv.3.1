import type {Metadata} from "next";
import RadioConsole from "../../../components/RadioConsole";
export const metadata:Metadata={title:"RDLO RADIO",alternates:{canonical:"/artistes/rdlo/radio"}};
export default function RadioPage(){return <RadioConsole initialStation="rdlo"/>}
