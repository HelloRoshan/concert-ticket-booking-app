export default function TierUpdateComponent({ currentTicketCount, remainingTicketCount, totalTickets, tierName, tierPrice,  onTierCountUpdate}: any) {
    return (
        <div className="py-3 mb-4 flex justify-between border-b border-gray-500" style={{ maxWidth: "500px"}}>
            <div>
                <div className="tier-name text-md"><span className="font-bold">{tierName} Tickets</span> | USD ${tierPrice}</div>
                {
                    remainingTicketCount > 0 ? 
                        (<div className="text-sm">{remainingTicketCount} of {totalTickets} left</div>)
                    :
                    <div className="text-xs font-bold italic text-gray-600">{tierName} tickets are sold out</div>
                }
            </div>
            
            <div className="mt-2">
                <input type="button"
                value="-"
                className={`bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded ${currentTicketCount ==0 ? "disabled:opacity-25 cursor-not-allowed" : ""}`}
                onClick={() => onTierCountUpdate(-1, tierName)}
                disabled={currentTicketCount ==0 ? true : false} />
                <span className="ticket-count px-4" style={{minWidth: '40px'}}>{currentTicketCount}</span>
                <input type="button"
                className={`bg-transparent hover:bg-blue-500 text-blue-700 font-semibold hover:text-white py-2 px-4 border border-blue-500 hover:border-transparent rounded ${currentTicketCount >= remainingTicketCount? "disabled:opacity-25 cursor-not-allowed": ""}`}
                onClick={() => onTierCountUpdate(1, tierName)}
                disabled={(currentTicketCount >= remainingTicketCount) ? true : false}
                value="+"  />
            </div>
        </div>
    );
}