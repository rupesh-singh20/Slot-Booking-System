require("dotenv").config({ path: "./.env" });
const mongoose = require("mongoose");
const request = require("supertest");
const app = require("../app");
const User = require("../models/User");
const Service = require("../models/Service");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");

let token = "";
let serviceId = "";
let bookingMongoId = "";

// Connect to DB before all tests
beforeAll(async () => {
  await mongoose.connect(process.env.MONGO_URI);

  // Clean up test data
  await User.deleteMany({ email: "testuser@kineticage.com" });
  await Service.deleteMany({ name: "Test Physio Service" });

  // Create a test service
  const service = await Service.create({
    name: "Test Physio Service",
    description: "Test description",
    duration: 60,
    price: 1000,
    category: "Test",
    image: "",
    isActive: true,
  });
  serviceId = service._id.toString();
});

// Clean up after all tests
afterAll(async () => {
  await User.deleteMany({ email: "testuser@kineticage.com" });
  await Service.deleteMany({ name: "Test Physio Service" });
  await Booking.deleteMany({ serviceId });
  await Payment.deleteMany({});
  await mongoose.connection.close();
});

// ─── AUTH TESTS ─────────────────────────────────────────────────────────────

describe("Registration", () => {
  it("should register a new user", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "testuser@kineticage.com",
      password: "password123",
    });
    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.token).toBeDefined();
  });

  it("should fail if email already exists", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "testuser@kineticage.com",
      password: "password123",
    });
    expect(res.statusCode).toBe(400);
    expect(res.body.success).toBe(false);
  });

  it("should fail with invalid email", async () => {
    const res = await request(app).post("/api/auth/register").send({
      name: "Test User",
      email: "not-an-email",
      password: "password123",
    });
    expect(res.statusCode).toBe(400);
  });
});

describe("Login", () => {
  it("should log in and return a token", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "testuser@kineticage.com",
      password: "password123",
    });
    expect(res.statusCode).toBe(200);
    expect(res.body.data.token).toBeDefined();
    token = res.body.data.token; // Save for later tests
  });

  it("should fail with wrong password", async () => {
    const res = await request(app).post("/api/auth/login").send({
      email: "testuser@kineticage.com",
      password: "wrongpassword",
    });
    expect(res.statusCode).toBe(401);
  });
});

describe("Auth Middleware", () => {
  it("should return user profile with valid token", async () => {
    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.email).toBe("testuser@kineticage.com");
  });

  it("should reject request without token", async () => {
    const res = await request(app).get("/api/auth/me");
    expect(res.statusCode).toBe(401);
  });

  it("should reject invalid token", async () => {
    const res = await request(app)
      .get("/api/auth/me")
      .set("Authorization", "Bearer invalidtoken123");
    expect(res.statusCode).toBe(401);
  });
});

// ─── SLOT TESTS ─────────────────────────────────────────────────────────────

describe("Slot Availability", () => {
  it("should return available slots for a valid service and date", async () => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    const dateStr = tomorrow.toISOString().split("T")[0];

    const res = await request(app).get(
      `/api/slots/available?serviceId=${serviceId}&date=${dateStr}`
    );
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
    expect(res.body.data.length).toBeGreaterThan(0);
  });

  it("should fail without required query params", async () => {
    const res = await request(app).get("/api/slots/available");
    expect(res.statusCode).toBe(400);
  });
});

// ─── BOOKING TESTS ───────────────────────────────────────────────────────────

describe("Booking", () => {
  const tomorrow = new Date();
  tomorrow.setDate(tomorrow.getDate() + 1);
  const bookingDate = tomorrow.toISOString().split("T")[0];

  it("should create a booking successfully", async () => {
    const res = await request(app)
      .post("/api/bookings")
      .set("Authorization", `Bearer ${token}`)
      .send({
        serviceId,
        date: bookingDate,
        startTime: "10:00",
        endTime: "11:00",
        paymentMethod: "COD",
      });

    expect(res.statusCode).toBe(201);
    expect(res.body.success).toBe(true);
    expect(res.body.data.booking.bookingId).toMatch(/^KA-/);
    bookingMongoId = res.body.data.booking._id;
  });

  it("should PREVENT duplicate booking for the same slot", async () => {
    // Attempt to book the exact same service/date/time again
    const res = await request(app)
      .post("/api/bookings")
      .set("Authorization", `Bearer ${token}`)
      .send({
        serviceId,
        date: bookingDate,
        startTime: "10:00",
        endTime: "11:00",
        paymentMethod: "COD",
      });

    expect(res.statusCode).toBe(409);
    expect(res.body.success).toBe(false);
  });

  it("should fail to create booking without auth", async () => {
    const res = await request(app).post("/api/bookings").send({
      serviceId,
      date: bookingDate,
      startTime: "11:00",
      endTime: "12:00",
      paymentMethod: "COD",
    });
    expect(res.statusCode).toBe(401);
  });

  it("should retrieve user bookings", async () => {
    const res = await request(app)
      .get("/api/bookings/my")
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(Array.isArray(res.body.data)).toBe(true);
  });

  it("should retrieve a specific booking by ID", async () => {
    const res = await request(app)
      .get(`/api/bookings/${bookingMongoId}`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.bookingId).toMatch(/^KA-/);
  });

  it("should cancel a booking", async () => {
    const res = await request(app)
      .patch(`/api/bookings/${bookingMongoId}/cancel`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(200);
    expect(res.body.data.bookingStatus).toBe("Cancelled");
  });

  it("should fail to cancel an already cancelled booking", async () => {
    const res = await request(app)
      .patch(`/api/bookings/${bookingMongoId}/cancel`)
      .set("Authorization", `Bearer ${token}`);
    expect(res.statusCode).toBe(400);
  });
});

// ─── CONCURRENT BOOKING TEST ─────────────────────────────────────────────────

describe("Concurrent Booking (Double-Booking Prevention)", () => {
  it("should allow only ONE booking when two requests arrive simultaneously", async () => {
    const tomorrow2 = new Date();
    tomorrow2.setDate(tomorrow2.getDate() + 1);
    const dateStr = tomorrow2.toISOString().split("T")[0];

    const bookingPayload = {
      serviceId,
      date: dateStr,
      startTime: "14:00",
      endTime: "15:00",
      paymentMethod: "COD",
    };

    // Fire two requests at the same time
    const [res1, res2] = await Promise.all([
      request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${token}`)
        .send(bookingPayload),
      request(app)
        .post("/api/bookings")
        .set("Authorization", `Bearer ${token}`)
        .send(bookingPayload),
    ]);

    const statuses = [res1.statusCode, res2.statusCode];
    // Exactly one should succeed (201), exactly one should fail (409)
    expect(statuses).toContain(201);
    expect(statuses).toContain(409);
  });
});
