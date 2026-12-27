
import { db } from "../prisma/db";

export async function getAllEvents() {
  const events = await db.orm.public.Event
    .where({ status: "PUBLISHED" })
    .include("venue")
    .include("eventTickets", (ticket) =>
      ticket.include("category")
    )
    .orderBy((event) => event.startAt.asc())
    .all();

  return events.map((event) => ({
    ...event,
    eventTickets: event.eventTickets.map((ticket) => ({
      ...ticket,
      availableQuantity:
        ticket.totalQuantity -
        ticket.reservedQuantity -
        ticket.soldQuantity,
    })),
  }));
}

export async function getEventById(id: string) {
  const event = await db.orm.public.Event
    .where({ id })
    .where({ status: "PUBLISHED" })
    .include("venue")
    .include("eventTickets", (ticket) =>
      ticket.include("category")
    )
    .first();

  if (!event) {
    return null;
  }

  return {
    ...event,
    eventTickets: event.eventTickets.map((ticket) => ({
      ...ticket,
      availableQuantity:
        ticket.totalQuantity -
        ticket.reservedQuantity -
        ticket.soldQuantity,
    })),
  };
}
