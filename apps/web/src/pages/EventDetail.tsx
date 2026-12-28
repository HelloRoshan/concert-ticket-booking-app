import { useLoaderData, useRevalidator } from "react-router";
import { useState } from "react";

import { createBooking } from "../services/booking.api";
import { getApiErrorMessage } from "../lib/api-error";

import EventInfo from "../components/EventInfo";
import TierUpdateComponent from "../components/TierUpdateComponent";

export default function NotFound() {
    const {eventDetail}  = useLoaderData();
    const revalidator = useRevalidator();

    // Tier Ticket Count
    const [vipTierCount, setVIPTier] = useState(0);
    const [frTierCount, setFRTier] = useState(0);
    const [gaTierCount, setGATier] = useState(0);

    // User Details
    const [userName, setUserName] = useState('');
    const [userEmail, setUserEmail] = useState('');

    // To prevent Double Booking by the same person
    const [isProcessing, setProcessing] = useState(false); 


    const stateMap: any = {
        VIP: vipTierCount,
        FR: frTierCount,
        GA: gaTierCount
    };

    function updateTierCount(update: number, tierName: string) {
        if(tierName =="VIP") {
            setVIPTier(vipTierCount + update);
        } else if (tierName == "FR") {
            setFRTier(frTierCount + update);
        } else {
            setGATier(gaTierCount + update);
        }
    }

    function resetValues() {
        setVIPTier(0);
        setFRTier(0);
        setGATier(0);
        setUserEmail('');
        setUserName('');
    }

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

    function handleUserNameChange(e: any) {
        setUserName(e.target.value.trim());
    }

    function handleEmailChange(e: any) {
        setUserEmail(e.target.value.trim())
    }

    async function bookTickets(e: any) {
        e.preventDefault();
        let tierQuantityList: any = [];
        eventDetail.eventTickets.forEach((tier: any) => {
            if(stateMap[tier.category.name]>0){
                tierQuantityList.push({
                    eventTicketId: tier.id,
                    quantity: stateMap[tier.category.name]
                })
            }
        })

        try{
            setProcessing(true);
            const result = await createBooking({
                eventId: eventDetail.eventTickets[0].eventId,
                customerName: userName,
                customerEmail: userEmail,
                items: tierQuantityList
            })
            alert(`Booking created !! Reference: ${result.data.bookingReference}`);
            revalidator.revalidate();
            resetValues();
        } catch(err) {
            alert(getApiErrorMessage(err))
            // get updated ticket count
            revalidator.revalidate();
            setProcessing(false);
        }
        finally {
            setProcessing(false)
        }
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
                                    <TierUpdateComponent
                                        key={index}
                                        currentTicketCount={stateMap[tier.category.name]}
                                        remainingTicketCount={tier.totalQuantity-tier.soldQuantity-tier.reservedQuantity}
                                        totalTickets={tier.totalQuantity}
                                        tierName={tier.category.name}
                                        tierPrice={tier.category.defaultPrice}
                                        onTierCountUpdate={updateTierCount}
                                    />
                                )
                            })
                        }
                        <div className="py-2 px-3 text-md font-bold">Enter Details</div>
                        <input
                            type="text"
                            placeholder="Name"
                            className="mb-3 shadow appearance-none border rounded w-lg mx-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                            value={userName}
                            onChange={handleUserNameChange}
                        />
                        <input
                            type="email"
                            placeholder="Email"
                            className="mb-3 shadow appearance-none border rounded w-lg mx-2 py-2 px-3 text-gray-700 leading-tight focus:outline-none focus:shadow-outline"
                            required
                            value={userEmail}
                            onChange={handleEmailChange}
                        />
                        {/* Switch text choose ticket and enter details to checkout */}
                        <button type="submit"
                        className={`bg-blue-500 hover:bg-blue-700 text-white font-bold py-2 px-4 border border-blue-700 rounded ${isProcessing||((vipTierCount+frTierCount+gaTierCount)<=0) ? 'cursor-not-allowed disabled:opacity-25': ''}`}
                        disabled={isProcessing||((vipTierCount+frTierCount+gaTierCount)<=0)? true: false}>
                            Checkout {checkOutTotal()}
                        </button>
                    </form>
                </section>
            </div>
        </>
    )
}