import type {Metadata} from "next";
import RadioConsole from "../../../components/RadioConsole";
export const metadata:Metadata={title:"TALP RADIO",alternates:{canonical:"/ingenieurs-son/tom-a-la-prod/radio"}};
export default function RadioPage(){return <RadioConsole initialStation="studio"/>}
