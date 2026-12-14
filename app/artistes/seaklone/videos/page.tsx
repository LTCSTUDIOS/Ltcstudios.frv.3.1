import type {Metadata} from "next";
import UniverseVideoLibrary from "../../../components/UniverseVideoLibrary";
export const metadata:Metadata={title:"SeaKlone · Clips",alternates:{canonical:"/artistes/seaklone/videos"}};
export default function VideoPage(){return <UniverseVideoLibrary identity="seaklone"/>}
