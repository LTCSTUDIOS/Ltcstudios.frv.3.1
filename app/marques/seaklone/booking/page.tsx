import Booking from "../../../booking/page";
export const metadata = {title:"Booking · SeaKlone",alternates:{canonical:"/artistes/seaklone/booking"}};
export default function SeaKloneBooking(){return <Booking searchParams={Promise.resolve({artiste:"seaklone"})}/>;}
