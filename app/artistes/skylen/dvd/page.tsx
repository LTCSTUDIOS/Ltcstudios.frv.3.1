import type {Metadata} from "next";
import {getSkyPresentation} from "../../../data/skylen-media.server";
import SkyDVDLibrary from "../../../components/SkyDVDLibrary";
export const metadata:Metadata={title:"SKYLEN. · DVD",alternates:{canonical:"/artistes/skylen/dvd"}};
export default function DVDPage(){return <SkyDVDLibrary presentation={getSkyPresentation()}/>}
