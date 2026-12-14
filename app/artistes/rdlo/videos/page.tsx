import type {Metadata} from "next";
import UniverseVideoLibrary from "../../../components/UniverseVideoLibrary";
export const metadata:Metadata={title:"RDLO · Vidéos",alternates:{canonical:"/artistes/rdlo/videos"}};
export default function VideoPage(){return <UniverseVideoLibrary identity="rdlo"/>}
