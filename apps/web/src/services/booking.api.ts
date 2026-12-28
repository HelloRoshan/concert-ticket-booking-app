
import api from "../lib/axios";

export interface BookingRequest {
  eventId: string;
  customerName: string;
  customerEmail: string;
  items: {
    eventTicketId: string;
    quantity: number;
  }[];
}

export interface BookingResponse {
  success: boolean;
  message: string;
  data: {
    bookingId: string;
    bookingReference: string;
    status: "PENDING" | "CONFIRMED";
    totalAmount: string;
    items: {
      id: string;
      quantity: number;
      unitPrice: string;
      subtotal: string;
    }[];
  };
}

export async function createBooking(
  payload: BookingRequest
): Promise<BookingResponse> {
  const response = await api.post<BookingResponse>(
    "/bookings",
    payload
  );

  return response.data;
}
