
import { db } from "./prisma/db";

async function seed() {
  await db.transaction(async (tx) => {
    // 1. Create venues
    const venues = await tx.orm.public.Venue.createAll([
      {
        name: "Bhrikutimandap",
        address: "Bhrikutimandap",
        city: "Kathmandu",
        country: "Nepal",
      },
      {
        name: "Dasharath Stadium",
        address: "Tripureshwor",
        city: "Kathmandu",
        country: "Nepal",
      },
      {
        name: "Pokhara Exhibition Centre",
        address: "Naya Bazaar",
        city: "Pokhara",
        country: "Nepal",
      },
      {
        name: "Chitwan Expo Centre",
        address: "Bharatpur",
        city: "Bharatpur",
        country: "Nepal",
      },
    ]);

    // 2. Create reusable ticket categories
    const categories = await tx.orm.public.TicketCategory.createAll([
      {
        name: "VIP",
        description: "Premium access",
        defaultPrice: "100.00",
      },
      {
        name: "FR",
        description: "Front row access",
        defaultPrice: "50.00",
      },
      {
        name: "GA",
        description: "General admission",
        defaultPrice: "10.00",
      },
    ]);

    // 3. Create events
    const events = await tx.orm.public.Event.createAll([
      {
        title: "Kathmandu Music Festival 2027",
        description: "A live music festival featuring popular Nepali artists.",
        venueId: venues[0].id,
        startAt: new Date("2027-02-15T10:15:00.000Z"),
        endAt: new Date("2027-02-15T16:15:00.000Z"),
        status: "PUBLISHED",
        imageUrl: "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200",
      },
      {
        title: "Nepal Rock Fest 2027",
        description: "An energetic night of live rock performances.",
        venueId: venues[1].id,
        startAt: new Date("2027-03-20T11:00:00.000Z"),
        endAt: new Date("2027-03-20T18:00:00.000Z"),
        status: "PUBLISHED",
        imageUrl: "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200",
      },
      {
        title: "Pokhara EDM Night 2027",
        description: "An electronic dance music experience.",
        venueId: venues[2].id,
        startAt: new Date("2027-04-10T12:00:00.000Z"),
        endAt: new Date("2027-04-10T19:00:00.000Z"),
        status: "PUBLISHED",
        imageUrl: "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200",
      },
      {
        title: "Chitwan Cultural Music Festival",
        description: "A celebration of music and culture.",
        venueId: venues[3].id,
        startAt: new Date("2027-05-15T09:00:00.000Z"),
        endAt: new Date("2027-05-15T16:00:00.000Z"),
        status: "DRAFT",
        imageUrl: "https://images.unsplash.com/photo-1506157786151-b8491531f063?w=1200",
      },
    ]);

    // 4. Create event-specific ticket allocations
    const ticketAllocations = events.flatMap((event, index) => [
      {
        eventId: event.id,
        categoryId: categories[0].id,
        price: "100.00",
        currency: "USD",
        totalQuantity: 100,
      },
      {
        eventId: event.id,
        categoryId: categories[1].id,
        price: "50.00",
        currency: "USD",
        totalQuantity: 200,
      },
      {
        eventId: event.id,
        categoryId: categories[2].id,
        price: "10.00",
        currency: "USD",
        totalQuantity: 500 + index * 100,
      },
    ]);

    await tx.orm.public.EventTicket.createAll(ticketAllocations);

    console.log("Database seeded successfully!");
    console.log({
      venues: venues.length,
      categories: categories.length,
      events: events.length,
      eventTicketAllocations: ticketAllocations.length,
    });
  });
}

try {
  seed();
} catch (error) {
  console.error("Seeding failed:", error);
  process.exitCode = 1;
} finally {
  db.close();
}
