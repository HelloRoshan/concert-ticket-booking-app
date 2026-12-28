
# Concert Ticket Booking

This is a Concert Ticket Booking App. The Homepage lists all the events that is happening soon. You can click on the event to see the details and also book tickets. It is build using React, Node, TypeScript and PostgreSQL.

The Main Objective of the project is to handle booking requests under race conditons.
# Installation and Setup

### Prerequisites

Install the following before running the project:

| Requirement | Version |
|---|---|
| Node.js | 24 LTS recommended |
| npm | Included with Node.js |
| PostgreSQL | 15 or later |
| Git | Latest version |

- [Download Node.js](https://nodejs.org/en/download/)
- [Download PostgreSQL](https://www.postgresql.org/download/)

Prisma ORM 8 requires Node.js 22.18+, 24.11+, or 26+, and PostgreSQL 15 or later. Node.js 24 LTS is recommended.

### 1. Clone the repository

```bash
git clone https://github.com/HelloRoshan/concert-ticket-booking-app.git
cd concert-ticket-booking-app
```

### 2. Set up PostgreSQL

Make sure PostgreSQL is running.

Create a database for the project:

```sql
CREATE DATABASE booking_app;
```

You can create the database using pgAdmin or the PostgreSQL command line.

### 3. Configure the backend

Navigate to the backend directory:

```bash
cd apps/api
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the backend directory inside `apps/api`:

```env
PORT=5000
DATABASE_URL="postgresql://postgres:YOUR_PASSWORD@localhost:5432/booking_app"
```

Replace `YOUR_PASSWORD` with your local PostgreSQL password.

### 4. Set up the database

Run the existing Prisma migrations:

```bash
npx prisma db migrate
```

Seed the database with sample data:

```bash
npm run db:seed
```

The database should now contain the required tables and sample events.

### 5. Start the backend

From the backend directory:

```bash
npm run dev
```

The backend API will be available at:

```text
http://localhost:5000
```

### 6. Set up the frontend

Open a second terminal and navigate to the frontend directory:

```bash
cd ../../apps/web
```

Install dependencies:

```bash
npm install
```

Create a `.env` file in the frontend directory inside `apps/web`:

```env
API_URL=http://localhost:5000/api
```

Start the frontend:

```bash
npm run dev
```

The frontend will be available at:

```text
http://localhost:5173
```

### 7. Run the application

Both applications must be running:

| Application | URL |
|---|---|
| Frontend | http://localhost:5173 |
| Backend API | http://localhost:5000 |
| API base URL | http://localhost:5000/api |

Open the frontend URL in your browser to use the application.

### Optionally:
After all the above installation process you can go to the project root directory\
From the project root directory:

Install all the root directory dependencies
```bash
npm install
```
then run the following command to run both front and backend servers

```bash
npm run dev
```

This starts both the frontend and backend development servers.

### Troubleshooting

- **Database connection error:** Check that PostgreSQL is running and the `DATABASE_URL` credentials are correct.
- **Port already in use:** Stop the other application using that port or configure a different port.
- **Missing environment variables:** Ensure the `.env` files exist in the correct directories.
- **Database tables missing:** Run `npx prisma db migrate` from the backend directory.
- **Frontend cannot connect to backend:** Check `_API_URL` and ensure the backend is running.

### Notes

- Do not commit `.env` files or expose database credentials.
- Use `.env.example` files as templates when sharing the project.
- Keep the Prisma migration files in version control so other developers can create the same database structure.
- Run `npm install` again whenever project dependencies change.
# Functional Requirements

- There are three tier of tickets: VIP, Front Row, general admission(GA) priced at $100, $50 & $10. Users can view the total tickets available for the event and also see available tickets at tier level.
- User is able to book more than 1 tickets and tickets from different tiers in a single purchase.
- Two Users can't book same ticket 
- UTC Date and Time is converted to local date and time for users from any place to view details based on where they are located
# Non-Functional Requirements

### Availability target

The following approaches can be used to increase the availability with four nine design intent:
- Distribute frontend assets through a geographically distributed CDN.
- Distribute incoming traffic across multiple healthy application instances.
- Deploy multiple stateless Node.js instances across availability zones.
- Use managed PostgreSQL with primary-replica replication and automated failover.
- Enable automated database backups and point-in-time recovery.
- Maintain a secondary region for disaster recovery and regional failover.
- Implement health checks, uptime monitoring, centralised logging and automated alerts.

### Scale

Considering 1 million DAU and 50,000 concurrent users for future we could implement the following strategies:

- For Frontend we could use CDN and static asset caching to load the web application faster and avoid wait times.
- For Node.js API we could horizontally scale the application hosting the application in multiple instances/servers. We use load balancing to distribute the incoming traffic.
- For PostgreSQL part, we can implement indexing, connection pooling and read replicas for faster access
- Scale Postgres Database horizontally so, single source of truth remains for consistent and updated ticket information for users around the globe.
- Single Database can also be a potential bottleneck. To improve availability we can use approaches as database backups, monitoring and managed database services


### Performance

For achieving booking request p95<500ms, we implement the following the approaches:

- Database indexes on event IDs, tier IDs, and booking IDs
- Atomic inventory updates to avoid unnecessary read/write oeprations
- Connection pooling using Prisma's supported PostgreSQL connection configuration
- Avoiding unnecessary API calls and large response payloads.
- Keeping synchronous bookng operations minimal
- Frontend validation to avoid unnecessary calls to the api.


### Consistency & Concurrency
The following has been implemented prevent double booking under race conditions:

- Used atomic SQL updates to check availability and reserve tickets in a single operation.
- Leveraged PostgreSQL row-level locking to serialise concurrent updates(Avoiding Double booking in race conditions)[Link to Code Block](apps/api/src/services/booking.service.ts#L89-L96)
- Applied conditional availability checks to prevent reservations exceeding available tickets.[Link to Code Blocks](apps/api/src/services/booking.service.ts#L152-L170)
- Roll back the entire transaction if any booking operation fails.
- Enforced database constraints to prevent negative quantities and ticket overselling.
- Used frontend validation for displaying availability, not enforcing booking limits.
- Returned HTTP 409 Conflict when requested tickets are no longer available. Also updated the frontend shown quantities after the error message is shown to reflect correct data.

**Note:** Most of the implementation is available in [booking.service.ts](apps/api/src/services/booking.service.ts) file


### Current System Trade-offs

***Decision:*** Using PostgreSQL for Database\
***Trade-off:*** A relational database provide transactions, constraints and row-level locking, which are essential to prevent overselling. However, concurrent requests can cause database latency during high demand events\
***Future Development:*** Horizontally scale the databse. Additionally, backup and monitor database and use managed database services.

***Decision:*** No Limit to Ticket Purchase\
***Trade-off:*** A User might book or hoard majority of the tickets causing unfair sale.\
***Future Development:*** Implement quota/limit to a single user purchase.

***Decision:*** Tickets are directly sold rather than reserved\
***Trade-off:*** Users don't have enough time in race conditions to complete the purchase since, bookings are not held\
***Future Development:*** Ticket hold system could be implemented for furture implementation when payment and additional details needs to be filled out for purchase. This gives user enough time to book their tickets once it is reserved temporarily

### (Possible) Future Implementation 

These are the things that can be added to futher enhance the booking system:

- Ticket booking held for specific duration for the user to complete the payment.
- Add feature to send booking confirmation and generated tickets via e-mail.
- Add Venue Design for users to understand how the floor plans looks for the Venue.
- Add Localisation for multi-lingual support
- Ticket Limit(Quota) can be added to not let users hoard all the tickets