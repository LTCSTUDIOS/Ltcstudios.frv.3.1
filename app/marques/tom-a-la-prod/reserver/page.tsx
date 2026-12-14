import Reservations from "../../../reserver/page";
import MatrixRain from "../../../components/MatrixRain";
export const dynamic = "force-dynamic";
export const metadata = { title:"Réserver · Tom à la Prod", alternates:{canonical:"/reserver"} };
export default function StudioBooking(){return <><MatrixRain/><Reservations/></>;}
