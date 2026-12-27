import { useLoaderData } from "react-router";
import { UTC2LocalDateTime } from "../utils/utils"

export default function NotFound() {
    const {eventDetail}  = useLoaderData();
    return (
        <>
            <div className="container">
                <section className="event-details mt-[2rem]">
                    <img src={eventDetail.image} className="h-90 w-200 object-cover rounded-md" alt={eventDetail.title} />
                    <h1 className="text-4xl font-bold tracking-tight text-gray-900 mt-[24px]">{eventDetail.title}</h1>
                    <h3 className="text-xl italic text-gray-600 mt-[8px]">{eventDetail.description}</h3>
                    <h1 className="text-2xl font-medium mt-[32px] text-gray-800">Venue:</h1>
                    <h3 className="text-lg italic text-gray-600">{eventDetail.venue.name}</h3>
                    <h3 className="text-lg italic text-gray-600">{eventDetail.venue.address}</h3>
                    <h3 className="text-lg italic text-gray-600">{eventDetail.venue.city}, {eventDetail.venue.country}</h3>
                    <h1 className="text-lg italic text-gray-600">Door Opens: {UTC2LocalDateTime(eventDetail.startAt)}</h1>
                </section>
                <section className="event-booking-details">
                    <form action="">
                        <input type="text" />
                        <button type="submit">Book</button>
                    </form>
                </section>
            </div>
        </>
    )
}