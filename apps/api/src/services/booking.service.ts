
import { randomUUID } from "node:crypto";
import { db } from "../prisma/db";

type BookingItemInput = {
  eventTicketId: string;
  quantity: number;
};

type CreateBookingInput = {
  eventId: string;
  customerName: string;
  customerEmail: string;
  items: BookingItemInput[];
};

export class BookingError extends Error {
  constructor(
    message: string,
    public statusCode: number
  ) {
    super(message);
    this.name = "BookingError";
  }
}

// Convert a decimal price into cents without floating-point arithmetic.
function toCents(price: string): bigint {
  const [whole, fraction = ""] = price.split(".");

  return (
    BigInt(whole) * 100n +
    BigInt(fraction.padEnd(2, "0").slice(0, 2))
  );
}

function toDecimal(cents: bigint): string {
  const whole = cents / 100n;
  const fraction = (cents % 100n).toString().padStart(2, "0");

  return `${whole}.${fraction}`;
}

export async function createBooking(input: CreateBookingInput) {
  const {
    eventId,
    customerName,
    customerEmail,
    items,
  } = input;

  // Validate the booking request.
  if (
    !eventId ||
    !customerName?.trim() ||
    !customerEmail?.trim() ||
    !Array.isArray(items) ||
    items.length === 0
  ) {
    throw new BookingError("Invalid booking information", 400);
  }

  // Combine duplicate ticket selections.
  const quantities = new Map<string, number>();

  for (const item of items) {
    if (
      !item.eventTicketId ||
      !Number.isSafeInteger(item.quantity) ||
      item.quantity <= 0
    ) {
      throw new BookingError("Invalid ticket quantity", 400);
    }

    const current =
      quantities.get(item.eventTicketId) ?? 0;

    const combined = current + item.quantity;

    if (!Number.isSafeInteger(combined)) {
      throw new BookingError("Invalid ticket quantity", 400);
    }

    quantities.set(item.eventTicketId, combined);
  }

  // Sort IDs to make concurrent bookings lock rows
  // in a consistent order.
  const selectedItems = [...quantities.entries()]
    .map(([eventTicketId, quantity]) => ({
      eventTicketId,
      quantity,
    }))
    .sort((a, b) =>
      a.eventTicketId.localeCompare(b.eventTicketId)
    );

  return db.transaction(async (tx) => {
    // 1. Check that the event exists and is published.
    const event = await tx.orm.public.Event
      .where({
        id: eventId,
        status: "PUBLISHED",
      })
      .first();

    if (!event) {
      throw new BookingError("Event not found or unavailable", 404);
    }

    if (event.startAt <= new Date()) {
      throw new BookingError("This event is no longer bookable", 409);
    }

    // 2. Create the confirmed booking.
    const booking = await tx.orm.public.Booking.create({
      bookingReference: `BK-${randomUUID()}`,
      eventId,
      customerName: customerName.trim(),
      customerEmail: customerEmail.trim().toLowerCase(),
      totalAmount: "0.00",
      status: "CONFIRMED",
    });

    let totalCents = 0n;
    const bookingItems = [];

    // 3. Reserve each ticket category.
    for (const item of selectedItems) {
      const reservationQuery = tx.raw.sql`
        UPDATE "event_tickets"
        SET "sold_quantity" =
          "sold_quantity" + ${item.quantity}
        WHERE "id" = ${item.eventTicketId}::uuid
          AND "event_id" = ${eventId}::uuid
          AND (
            "total_quantity" -
            "reserved_quantity" -
            "sold_quantity"
          ) >= ${item.quantity}
        RETURNING "price"
      `
        .returnsRow({
          price: "pg/numeric@1",
        })
        .build();

      const reservedTickets = await tx.query(reservationQuery);

      // No row means the ticket doesn't belong to this event
      // or there aren't enough tickets available.
      if (reservedTickets.length === 0) {
        const tierQuery = tx.raw.sql`
          SELECT t.name AS tier from event_tickets as e
            INNER JOIN ticket_categories as t
            ON e.category_id = t.id
            WHERE e.id = ${item.eventTicketId}
          `
          .returnsRow({
            tier: 'pg/text@1'
          }).build();

        // Get Tier Name with no tickets
        const tierName = await tx.query(tierQuery);

        throw new BookingError(
          `Tickets unavailable for category ${tierName[0]?.tier || item.eventTicketId}`,
          409
        );
      }

      const unitPrice = reservedTickets[0].price;
      const subtotalCents =
        toCents(unitPrice) * BigInt(item.quantity);

      totalCents += subtotalCents;

      // 4. Save the booking item and price snapshot.
      const bookingItem = await tx.orm.public.BookingItem.create({
        bookingId: booking.id,
        eventTicketId: item.eventTicketId,
        quantity: item.quantity,
        unitPrice,
        subtotal: toDecimal(subtotalCents),
      });

      bookingItems.push(bookingItem);
    }

    // 5. Update the booking total.
    const totalAmount = toDecimal(totalCents);

    await tx.orm.public.Booking
      .where({ id: booking.id })
      .updateFirst({ totalAmount });

    return {
      bookingId: booking.id,
      bookingReference: booking.bookingReference,
      eventId: booking.eventId,
      customerName: booking.customerName,
      customerEmail: booking.customerEmail,
      status: booking.status,
      totalAmount,
      items: bookingItems,
    };
  });
}
