# Rajvesta Backend

Node.js + Express + TypeScript backend API for Rajvesta.

## Tech Stack

- **Runtime**: Node.js
- **Framework**: Express.js
- **Language**: TypeScript
- **Database**: PostgreSQL (Supabase)
- **ORM**: Prisma

## Project Structure

```
src/
├── config/
│   └── db.ts          # Database connection
├── modules/
│   ├── enquiries/     # Enquiry management
│   └── newsletter/    # Newsletter subscription
├── app.ts            # Express app setup
└── server.ts         # Server entry point
prisma/
└── schema.prisma     # Database schema
```

## Setup Instructions

### 1. Install Dependencies

```bash
npm install
```

### 2. Environment Variables

Create a `.env` file in the root directory:

```bash
cp .env.example .env
```

Update with your Supabase PostgreSQL connection string:

```
DATABASE_URL=postgresql://user:password@host:5432/rajvesta
NODE_ENV=development
PORT=5000
FRONTEND_URL=http://localhost:5173
```

### 3. Initialize Prisma

Generate Prisma client:

```bash
npm run prisma:generate
```

Run migrations:

```bash
npm run prisma:migrate
```

### 4. Start Development Server

```bash
npm run dev
```

Server will run on `http://localhost:5000`

## Available Scripts

- `npm run dev` - Start development server with hot reload
- `npm run build` - Build for production
- `npm start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio
- `npm run lint` - Run ESLint

## API Endpoints

### Enquiries
- `POST /api/enquiries` - Create enquiry
- `GET /api/enquiries` - Get all enquiries
- `GET /api/enquiries/:id` - Get enquiry by ID
- `PUT /api/enquiries/:id` - Update enquiry
- `DELETE /api/enquiries/:id` - Delete enquiry

### Newsletter
- `POST /api/newsletter/subscribe` - Subscribe to newsletter
- `GET /api/newsletter/subscribers` - Get all subscribers
- `DELETE /api/newsletter/unsubscribe/:id` - Unsubscribe

## Database Schema

### Enquiry
- `id` - Unique identifier
- `name` - Enquirer name
- `email` - Enquirer email
- `phone` - Enquirer phone
- `message` - Enquiry message
- `packageId` - Related package ID (optional)
- `createdAt` - Creation timestamp
- `updatedAt` - Last update timestamp

### Newsletter
- `id` - Unique identifier
- `email` - Subscriber email (unique)
- `createdAt` - Subscription date
- `updatedAt` - Last update timestamp

## Next Steps

1. Connect your Supabase PostgreSQL database
2. Run migrations: `npm run prisma:migrate`
3. Uncomment route imports in `src/app.ts` when ready
4. Add validation middleware for request inputs
5. Set up authentication if needed
