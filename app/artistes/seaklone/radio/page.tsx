import type {Metadata} from "next";
import RadioConsole from "../../../components/RadioConsole";
export const metadata:Metadata={title:"CYCLONE RADIO",alternates:{canonical:"/artistes/seaklone/radio"}};
export default function RadioPage(){return <RadioConsole initialStation="seaklone"/>}
