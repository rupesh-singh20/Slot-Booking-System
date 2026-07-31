# KineticAge — Senior Wellness Slot Booking Application

A full-stack MERN application that allows users to browse senior wellness and mobility services, check real-time slot availability, book sessions, and manage bookings through a personal dashboard.

---

## 📸 Application Screenshots

### 🏠 Home Page & Wellness Services
![Home Page](docs/screenshots/home_page.png)

### 📅 Real-Time Slot Selection
![Slot Selection](docs/screenshots/slot_selection.png)

### 📊 User Booking Dashboard
![User Dashboard](docs/screenshots/dashboard.png)

---

## Features

- JWT-based user authentication (register / login / protected routes)
- Browse and filter KineticAge wellness services
- View available slots for the next 3 days
- Slot booking with double-booking prevention (MongoDB unique index + transactions)
- Payment support: Cash on Delivery (COD) and Mock Online Payment
- User dashboard with upcoming, past, and cancelled bookings
- Booking cancellation with confirmation dialog
- Responsive design — works on mobile and desktop
- Toast notifications for all user actions
- Centralized error handling and input validation

---

## Tech Stack

| Layer     | Technology                        |
|-----------|-----------------------------------|
| Frontend  | React 18, Vite, React Router v6   |
| Backend   | Node.js, Express.js               |
| Database  | MongoDB, Mongoose                 |
| Auth      | JWT (jsonwebtoken), bcryptjs      |
| HTTP      | Axios                             |
| Security  | Helmet, express-rate-limit, CORS  |
| Testing   | Jest, Supertest                   |
| Styles    | Vanilla CSS (custom design system)|

---

## Architecture

```
Route → Middleware → Controller → Service → Mongoose Model
```

**Backend** (`server/`): Modular structure with separate folders for controllers, services, models, routes, middleware, utils, and validators. Business logic is in service files — controllers are thin.

**Frontend** (`client/src/`): React with context-based auth state, reusable components, and React Router v6 for navigation.

---

## Folder Structure

```
Slot/
├── docs/
│   └── screenshots/
│       ├── home_page.png
│       ├── slot_selection.png
│       └── dashboard.png
├── server/
│   ├── config/db.js
│   ├── constants/index.js
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── scripts/seed.js
│   ├── services/
│   ├── tests/booking.test.js
│   ├── utils/
│   ├── validators/
│   ├── app.js
│   ├── server.js
│   ├── .env
│   └── .env.example
└── client/
    ├── index.html
    ├── vite.config.js
    └── src/
        ├── api/axios.js
        ├── components/
        ├── context/AuthContext.jsx
        ├── layouts/
        ├── pages/
        ├── routes/AppRoutes.jsx
        ├── App.jsx
        ├── main.jsx
        └── index.css
```

---

## Installation & Setup

### Prerequisites
- Node.js v18+
- MongoDB (local or MongoDB Atlas)

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd Slot
```

### 2. Setup Backend

```bash
cd server
npm install
```

Copy `.env.example` to `.env` and fill in your values:

```bash
cp .env.example .env
```

### 3. Setup Frontend

```bash
cd ../client
npm install
```

---

## Environment Variables

Create `server/.env` with:

```env
PORT=5000
NODE_ENV=development
MONGO_URI=mongodb://localhost:27017/kineticage
JWT_SECRET=your_super_secret_key_here
JWT_EXPIRES_IN=7d
CLIENT_URL=http://localhost:5173
```

---

## Running the Application

### Start Backend (from `server/`)

```bash
npm run dev
```

Server runs at `http://localhost:5000`

### Start Frontend (from `client/`)

```bash
npm run dev
```

App runs at `http://localhost:5173`

---

## Database Setup

### Seed Services

```bash
cd server
npm run seed
```

This inserts 6 KineticAge wellness services into MongoDB.

---

## Running Tests

```bash
cd server
npm test
```

Tests cover: registration, login, auth middleware, slot availability, booking creation, duplicate booking prevention, concurrent booking (race condition), booking retrieval, and cancellation.

---

## API Endpoints

### Auth

| Method | Endpoint            | Auth | Description          |
|--------|---------------------|------|----------------------|
| POST   | /api/auth/register  | No   | Register new user    |
| POST   | /api/auth/login     | No   | Login and get token  |
| GET    | /api/auth/me        | Yes  | Get current user     |

### Services

| Method | Endpoint            | Auth | Description          |
|--------|---------------------|------|----------------------|
| GET    | /api/services       | No   | List active services |
| GET    | /api/services/:id   | No   | Get service details  |

### Slots

| Method | Endpoint                                        | Auth | Description            |
|--------|-------------------------------------------------|------|------------------------|
| GET    | /api/slots/available?serviceId=&date=           | No   | Get available time slots |

### Bookings

| Method | Endpoint                    | Auth | Description            |
|--------|-----------------------------|------|------------------------|
| POST   | /api/bookings               | Yes  | Create new booking     |
| GET    | /api/bookings/my            | Yes  | Get my bookings        |
| GET    | /api/bookings/:id           | Yes  | Get booking by ID      |
| PATCH  | /api/bookings/:id/cancel    | Yes  | Cancel a booking       |

### Payments

| Method | Endpoint                | Auth | Description              |
|--------|-------------------------|------|--------------------------|
| POST   | /api/payments/create    | Yes  | Process payment          |
| POST   | /api/payments/verify    | Yes  | Verify payment (online)  |

---

## Booking Workflow

```
Home → Services → Service Details
  → Slot Selection (pick date + time)
    → [Login required if not authenticated]
      → Booking Confirmation (review details)
        → Payment (COD or Mock Online)
          → Confirm → Booking Created (atomic)
            → Booking Success Page
              → Dashboard
```

---

## Payment Implementation

**Cash on Delivery (COD):**
- `paymentMethod = "COD"`, `paymentStatus = "Pending"`
- Slot is reserved immediately. Payment collected on arrival.

**Online Payment (Mock):**
- `paymentMethod = "ONLINE"`
- Simulates a payment gateway with 95% success rate.
- `transactionId` is generated and stored.
- In production: replace the mock logic in `payment.service.js` with a real Razorpay/Stripe SDK call.

No real card data is ever stored.

---

## Double-Booking Prevention

Two layers of protection work together:

**Layer 1 — MongoDB Unique Compound Index:**
```js
{ serviceId: 1, date: 1, startTime: 1 } → unique: true
```
MongoDB enforces this at the database engine level. Even if two API requests arrive simultaneously and both pass the pre-check, only one insert will succeed. The other gets a duplicate key error (code 11000), which the error middleware converts to a user-friendly 409 response.

**Layer 2 — MongoDB Transactions (ACID):**
The booking creation and payment record creation happen inside a single MongoDB session/transaction. If either step fails, the entire operation is rolled back — no partial data is left in the database.

```
bookingService.createBooking():
  session.startTransaction()
    → check if slot available
    → Booking.create([...], { session })
    → Payment.create([...], { session })
  session.commitTransaction()  ← only if both succeed
  // on any error:
  session.abortTransaction()   ← rollback both
```

---

## Security Practices

- Passwords hashed with bcrypt (salt rounds: 10)
- JWT tokens expire after 7 days
- All private routes protected by `auth.middleware.js`
- Users can only access their own bookings (ownership check in service layer)
- `helmet` sets security HTTP headers
- `express-rate-limit` prevents brute-force (100 req/15 min per IP)
- CORS restricted to the frontend origin
- `.env` file never committed to version control
- Error responses in production never expose stack traces
- No sensitive card data stored anywhere
