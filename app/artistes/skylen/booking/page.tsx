import Booking from "../../../booking/page";
export const metadata = {title:"Booking · Skylen",alternates:{canonical:"/booking"}};
export default function SkylenBooking(){return <Booking searchParams={Promise.resolve({artiste:"skylen"})}/>;}
