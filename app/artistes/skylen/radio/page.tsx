import type {Metadata} from "next";
import RadioConsole from "../../../components/RadioConsole";
export const metadata:Metadata={title:"SKY RADIO",alternates:{canonical:"/artistes/skylen/radio"}};
export default function RadioPage(){return <RadioConsole initialStation="skylen"/>}
