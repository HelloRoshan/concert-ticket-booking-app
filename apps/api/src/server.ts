import express from 'express';
import cors from 'cors';

const app = express();

let events = [
  {
    "id": "evt-001",
    "title": "Kathmandu Music Festival 2027",
    "slug": "kathmandu-music-festival-2027",
    "description": "A spectacular live music festival featuring popular Nepali singers, bands and emerging artists.",
    "category": {
      "id": "cat-001",
      "name": "Music",
      "slug": "music"
    },
    "venue": {
      "id": "ven-001",
      "name": "Bhrikutimandap",
      "address": "Bhrikutimandap, Kathmandu",
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "startAt": "2027-02-15T16:00:00+05:45",
    "endAt": "2027-02-15T22:00:00+05:45",
    "bookingStartAt": "2027-01-01T10:00:00+05:45",
    "bookingEndAt": "2027-02-14T23:59:00+05:45",
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1459749411175-04bf5292ceea?w=1200&auto=format&fit=crop",
    "ticketTiers": [
      {
        "id": "tier-001",
        "name": "Standard",
        "price": 1000,
        "currency": "NPR",
        "totalQuantity": 500,
        "reservedQuantity": 20,
        "soldQuantity": 180
      },
      {
        "id": "tier-002",
        "name": "VIP",
        "price": 2500,
        "currency": "NPR",
        "totalQuantity": 100,
        "reservedQuantity": 5,
        "soldQuantity": 45
      }
    ]
  },
  {
    "id": "evt-002",
    "title": "Rock The Valley",
    "slug": "rock-the-valley-2027",
    "description": "An electrifying rock concert featuring powerful performances, live guitars and unforgettable music.",
    "category": {
      "id": "cat-001",
      "name": "Music",
      "slug": "music"
    },
    "venue": {
      "id": "ven-002",
      "name": "Club Nova",
      "address": "Thamel, Kathmandu",
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "startAt": "2027-03-20T17:00:00+05:45",
    "endAt": "2027-03-20T23:00:00+05:45",
    "bookingStartAt": "2027-01-15T09:00:00+05:45",
    "bookingEndAt": "2027-03-19T23:59:00+05:45",
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=1200&auto=format&fit=crop",
    "ticketTiers": [
      {
        "id": "tier-003",
        "name": "General Admission",
        "price": 1500,
        "currency": "NPR",
        "totalQuantity": 400,
        "reservedQuantity": 15,
        "soldQuantity": 120
      },
      {
        "id": "tier-004",
        "name": "Backstage VIP",
        "price": 4000,
        "currency": "NPR",
        "totalQuantity": 50,
        "reservedQuantity": 3,
        "soldQuantity": 20
      }
    ]
  },
  {
    "id": "evt-003",
    "title": "Acoustic Nights",
    "slug": "acoustic-nights-2027",
    "description": "Enjoy an intimate evening of soulful acoustic performances, unplugged sessions and beautiful melodies.",
    "category": {
      "id": "cat-001",
      "name": "Music",
      "slug": "music"
    },
    "venue": {
      "id": "ven-003",
      "name": "Purple Haze Rock Bar",
      "address": "Thamel, Kathmandu",
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "startAt": "2027-02-28T18:00:00+05:45",
    "endAt": "2027-02-28T22:00:00+05:45",
    "bookingStartAt": "2027-01-20T09:00:00+05:45",
    "bookingEndAt": "2027-02-27T23:59:00+05:45",
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1516280440614-37939bbacd81?w=1200&auto=format&fit=crop",
    "ticketTiers": [
      {
        "id": "tier-005",
        "name": "Regular",
        "price": 800,
        "currency": "NPR",
        "totalQuantity": 150,
        "reservedQuantity": 5,
        "soldQuantity": 65
      },
      {
        "id": "tier-006",
        "name": "Front Row",
        "price": 1800,
        "currency": "NPR",
        "totalQuantity": 40,
        "reservedQuantity": 2,
        "soldQuantity": 18
      }
    ]
  },
  {
    "id": "evt-004",
    "title": "EDM Neon Festival",
    "slug": "edm-neon-festival-2027",
    "description": "A high-energy electronic dance music festival featuring DJs, immersive lighting and spectacular stage production.",
    "category": {
      "id": "cat-001",
      "name": "Music",
      "slug": "music"
    },
    "venue": {
      "id": "ven-004",
      "name": "Tundikhel",
      "address": "Tundikhel, Kathmandu",
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "startAt": "2027-04-10T17:00:00+05:45",
    "endAt": "2027-04-10T23:00:00+05:45",
    "bookingStartAt": "2027-02-01T09:00:00+05:45",
    "bookingEndAt": "2027-04-09T23:59:00+05:45",
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1470229722913-7c0e2dbbafd3?w=1200&auto=format&fit=crop",
    "ticketTiers": [
      {
        "id": "tier-007",
        "name": "Early Bird",
        "price": 1200,
        "currency": "NPR",
        "totalQuantity": 300,
        "reservedQuantity": 10,
        "soldQuantity": 200
      },
      {
        "id": "tier-008",
        "name": "Regular",
        "price": 2000,
        "currency": "NPR",
        "totalQuantity": 500,
        "reservedQuantity": 15,
        "soldQuantity": 150
      },
      {
        "id": "tier-009",
        "name": "VIP",
        "price": 5000,
        "currency": "NPR",
        "totalQuantity": 80,
        "reservedQuantity": 5,
        "soldQuantity": 30
      }
    ]
  },
  {
    "id": "evt-005",
    "title": "Jazz Under The Stars",
    "slug": "jazz-under-the-stars-2027",
    "description": "A magical outdoor jazz concert featuring talented musicians, smooth saxophone melodies and live instrumental performances.",
    "category": {
      "id": "cat-001",
      "name": "Music",
      "slug": "music"
    },
    "venue": {
      "id": "ven-005",
      "name": "Garden of Dreams",
      "address": "Thamel, Kathmandu",
      "city": "Kathmandu",
      "country": "Nepal"
    },
    "startAt": "2027-05-15T18:30:00+05:45",
    "endAt": "2027-05-15T22:00:00+05:45",
    "bookingStartAt": "2027-03-01T09:00:00+05:45",
    "bookingEndAt": "2027-05-14T23:59:00+05:45",
    "status": "PUBLISHED",
    "image": "https://images.unsplash.com/photo-1511192336575-5a79af67a629?w=1200&auto=format&fit=crop",
    "ticketTiers": [
      {
        "id": "tier-010",
        "name": "Standard",
        "price": 1000,
        "currency": "NPR",
        "totalQuantity": 120,
        "reservedQuantity": 5,
        "soldQuantity": 40
      },
      {
        "id": "tier-011",
        "name": "Premium Seating",
        "price": 2500,
        "currency": "NPR",
        "totalQuantity": 40,
        "reservedQuantity": 2,
        "soldQuantity": 15
      }
    ]
  }
];

app.use(cors()); // Allows all origins

// GET - Retrieve all eventslist
app.get('/eventslist', (req, res) => {
  res.json(events);
});

app.listen(8080, () => {
  console.log('REST API server running on port 8080');
});