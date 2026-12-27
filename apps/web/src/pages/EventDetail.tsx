import { useLoaderData } from "react-router";
import { useState } from "react";
import axios from "axios";
import EventInfo from "../compoenents/EventInfo";

export default function NotFound() {
    const {eventDetail}  = useLoaderData();

    const [vipTierCount, setVIPTier] = useState(0);
    const [frTierCount, setFRTier] = useState(0);
    const [gaTierCount, setGATier] = useState(0);
    const [isProcessing, setProcessing] = useState(false); 


    function updateVIPTier(update:any) {
        setVIPTier(vipTierCount + update);
    }
    // function updateFRTier(update) {
    //     setVIPTier(frTierCount + update);
    // }
    // function updateGATier(update) {
    //     setVIPTier(gaTierCount + update);
    // }
    function totalAvailableTickets() {
        let totalAvailableTickets = 0;
        eventDetail?.eventTickets.map((ticket:any) => {
            totalAvailableTickets += ticket.totalQuantity;
            totalAvailableTickets -= ticket.soldQuantity;
        });
        return totalAvailableTickets;
    }
    function checkOutTotal() {
        return `$${((vipTierCount*100)+(frTierCount*50)+(gaTierCount*10))}`
    }

    function bookTickets(e: any) {
        e.preventDefault();
        // try{
        //     setProcessing(true);
        //     axios.post("127.0.0.1/api/bookings", {
        //         eventId: eventDetail.eventTickets[0].eventId;
        //         customerName: string;
        //         customerEmail: string;
        //          for each tier
        //         items: {
        //             eventTicketId: string;
        //             quantity: number;
        //         }
        //     })
        //     .then((response) =>{
        //         console.log(response)
        //     });

        // } catch(err) {
        //     console.log(err)
        // }
        
        
    }


    return (
        <>
            <div className="container">
                <EventInfo event={eventDetail}/>
                <div>Only {totalAvailableTickets()} tickets remaining</div>
                <section className="event-booking-details mb-4">
                    {/* <div>Note: There is a {} ticket limit for this event</div> */}
                    <form onSubmit={bookTickets}>
                        {
                            eventDetail.eventTickets.map((tier: any, index: number) => {
                                return(
                                    <div className="py-3 mb-4 flex justify-between" style={{ maxWidth: "500px"}} key={index}>
                                        <div>
                                            <div className="tier-name text-md"><span className="font-bold">{tier.category.name}</span>  USD ${tier.category.defaultPrice}</div>
                                            <div className="text-sm">{tier.totalQuantity - tier.soldQuantity} of {tier.totalQuantity} left</div>
                                        </div>
                                        
                                        <div className="mt-2">
                                            <input type="button" value="-"
                                            className={`bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded ${vipTierCount ==0 ? "disabled:opacity-25 cursor-not-allowed" : ""}`}
                                            onClick={() => updateVIPTier(-1)}
                                            disabled={vipTierCount ==0 ? true : false} />
                                            <span className="ticket-count px-4" style={{minWidth: '40px'}}>{vipTierCount}</span>
                                            <input type="button"
                                            className={`bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded ${vipTierCount >= (tier.totalQuantity- tier.soldQuantity)? "disabled:opacity-25 cursor-not-allowed": ""}`}
                                            onClick={() => updateVIPTier(1)}
                                            disabled={(vipTierCount >= (tier.totalQuantity- tier.soldQuantity)) ? true : false}
                                            value="+"  />
                                        </div>
                                    </div>
                                )
                            })
                        }
                        <div className="py-2 px-3 text-md font-bold">Enter Details</div>
                        <input type="text" placeholder="Name" className="mb-3 shadow appearance-none border rounded w-lg mx-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required />
                        <input type="email" placeholder="Email" className="mb-3 shadow appearance-none border rounded w-lg mx-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" required/>
                        <input type="tel" placeholder="Phone Number" className="mb-3 shadow appearance-none border rounded w-lg mx-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline" />
                        {/* Switch text choose ticket and enter details to checkout */}
                        <button type="submit"
                        className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded ${isProcessing ? 'cursor-not-allowed disabled:opacity-25': ''}`}
                        disabled={isProcessing? true: false}>Checkout {checkOutTotal()}</button>
                    </form>
                </section>
            </div>
        </>
    )
}