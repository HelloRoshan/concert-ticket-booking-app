import { useLoaderData } from "react-router";

import EventCard from '../compoenents/EventCard';

export default function Home() {
    const {events}  = useLoaderData();

    return (
        <>
            <h4 className="text-3xl font-bold tracking-tight text-gray-900 m-4mb-[48px]">What's On</h4>
            <h3 className="text-xl font-bold tracking-tight text-gray-500 mb-[24px] mt-[24px]">Upcoming Events</h3>
            <section className="flex flex-wrap justify-between gap-4">
                {
                    events.length > 1 ?
                        events.map((event: any, index: number) => {
                            return (
                                <EventCard key={index} event={event}/>
                            )
                        })
                    : (
                        <h1>No Events happening at the moment. Check again soon</h1>
                    )
                }
            </section>
        </>
    )
}