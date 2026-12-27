import { useLoaderData } from "react-router";

export default function NotFound() {
    const {eventDetail}  = useLoaderData();
    return (
        <>
            <div className="container">
                <section className="event-details">
                    <h4>{eventDetail.title}</h4>
                    <h1>{eventDetail.description}</h1>
                    <h1>Venue:</h1>
                    <h1>{eventDetail.venue.name}</h1>
                    <h1>{eventDetail.venue.address}</h1>
                    <h1>{eventDetail.venue.city}, {eventDetail.venue.country}</h1>
                    <h1>Expected Start and End Times</h1>
                    <h1>{eventDetail.startAt}</h1>
                    <h1>{eventDetail.endAt}</h1>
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