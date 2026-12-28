import { UTC2LocalDateTime } from "../utils/utils"

export default function EventInfo({event}) {
    return (
        <>
            <section className="event-details my-[2rem]">
                <img src={event.imageUrl} className="h-90 w-200 object-cover rounded-md" alt={event.title} />
                <h1 className="text-4xl font-bold tracking-tight text-gray-900 mt-[24px]">{event.title}</h1>
                <h3 className="text-xl italic text-gray-600 mt-[8px]">{event.description}</h3>
                <h1 className="mt-[32px]"><span className="text-lg font-medium text-grey-800">Door Opens: </span><span className="text-sm italic">{UTC2LocalDateTime(event.startAt)}</span></h1>
                <h1 className="text-lg font-medium mt-[12px] text-gray-800">Venue:</h1>
                <h3 className="text-sm italic text-gray-600">{event.venue.name}</h3>
                <h3 className="text-sm italic text-gray-600">{event.venue.address}</h3>
                <h3 className="text-sm italic text-gray-600">{event.venue.city}, {event.venue.country}</h3>
            </section>
        </>
        
    )
}