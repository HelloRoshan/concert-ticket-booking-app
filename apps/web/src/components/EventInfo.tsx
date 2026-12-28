import { UTC2LocalDateTime } from "../utils/utils"

export default function EventInfo({event}) {
    return (
        <>
            <section className="event-details my-[2rem]">
                <img src={event.imageUrl} className="h-90 w-200 object-cover rounded-md" alt={event.title} />
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 mt-[24px]">{event.title}</h1>
                <h3 className="text-xl italic text-gray-600 mt-[8px]">{event.description}</h3>
                <h1 className="text-2xl font-medium mt-[32px] text-gray-800">Venue:</h1>
                <h3 className="text-lg italic text-gray-600">{event.venue.name}</h3>
                <h3 className="text-lg italic text-gray-600">{event.venue.address}</h3>
                <h3 className="text-lg italic text-gray-600">{event.venue.city}, {event.venue.country}</h3>
                <h1 className="text-lg italic text-gray-600">Door Opens: {UTC2LocalDateTime(event.startAt)}</h1>
            </section>
        </>
        
    )
}