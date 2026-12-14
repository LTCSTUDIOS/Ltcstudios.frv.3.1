import {StudioReservations} from "../../../reserver/page";
import MatrixRain from "../../../components/MatrixRain";
export const dynamic="force-dynamic";
export const metadata={title:"Réserver · TOMALAPROD",alternates:{canonical:"/reserver"}};
export default function StudioBooking(){return <><MatrixRain/><StudioReservations immersive/></>}
