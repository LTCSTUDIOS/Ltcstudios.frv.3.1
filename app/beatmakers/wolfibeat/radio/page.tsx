import type {Metadata} from "next";
import RadioConsole from "../../../components/RadioConsole";
export const metadata:Metadata={title:"WOLF RADIO",alternates:{canonical:"/beatmakers/wolfibeat/radio"}};
export default function RadioPage(){return <RadioConsole initialStation="wolfibeat"/>}
