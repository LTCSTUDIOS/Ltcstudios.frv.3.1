import Booking from "../../../booking/page";
export const metadata = {title:"Booking · SeaKlone",alternates:{canonical:"/booking"}};
export default function SeaKloneBooking(){return <Booking searchParams={Promise.resolve({artiste:"seaklone"})}/>;}
