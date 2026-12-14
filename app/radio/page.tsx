import type {Metadata} from "next";
import RadioConsole from "../components/RadioConsole";
export const metadata:Metadata={title:"LTC Radio",description:"Les stations indépendantes de LTC Studios.",alternates:{canonical:"/radio"}};
export default function RadioPage(){return <RadioConsole/>;}
