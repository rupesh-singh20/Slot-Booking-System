const mongoose = require("mongoose");
const Booking = require("../models/Booking");
const Payment = require("../models/Payment");
const Service = require("../models/Service");
const { generateBookingId } = require("../utils/generateId");
const ApiError = require("../utils/ApiError");
const { BOOKING_STATUS, PAYMENT_STATUS, PAYMENT_METHOD } = require("../constants");

/*
  createBooking — the most important function in this app.

  It uses a MongoDB session (transaction) to ensure that:
  1. The availability check and the booking insert happen atomically.
  2. If the payment record creation fails, the booking is also rolled back.
  3. If two users try to book the same slot at the same time, the unique
     index on {serviceId, date, startTime} ensures only one succeeds.
*/
const createBooking = async ({ userId, serviceId, date, startTime, endTime, paymentMethod }) => {
  const session = await mongoose.startSession();
  session.startTransaction();

  try {
    // 1. Validate service exists
    const service = await Service.findById(serviceId).session(session);
    if (!service || !service.isActive) {
      throw new ApiError(404, "Service not found or is currently unavailable.");
    }

    // 2. Server-side availability check (last line of defence before DB insert)
    const bookingDate = new Date(date);
    bookingDate.setHours(0, 0, 0, 0);
    const nextDay = new Date(bookingDate);
    nextDay.setDate(nextDay.getDate() + 1);

    const existing = await Booking.findOne({
      serviceId,
      date: { $gte: bookingDate, $lt: nextDay },
      startTime,
      bookingStatus: { $ne: BOOKING_STATUS.CANCELLED },
    }).session(session);

    if (existing) {
      throw new ApiError(409, "This slot is no longer available. Please choose another time.");
    }

    // 3. Create the booking
    const bookingId = generateBookingId();
    const bookingDate2 = new Date(date);

    const [booking] = await Booking.create(
      [
        {
          bookingId,
          userId,
          serviceId,
          date: bookingDate2,
          startTime,
          endTime,
          amount: service.price,
          paymentMethod,
          paymentStatus:
            paymentMethod === PAYMENT_METHOD.COD
              ? PAYMENT_STATUS.PENDING
              : PAYMENT_STATUS.PENDING, // Will be updated after payment verification
          bookingStatus: BOOKING_STATUS.CONFIRMED,
        },
      ],
      { session }
    );

    // 4. Create the payment record within the same transaction
    const [payment] = await Payment.create(
      [
        {
          bookingId: booking._id,
          userId,
          amount: service.price,
          method: paymentMethod,
          status: PAYMENT_STATUS.PENDING,
          transactionId: null,
        },
      ],
      { session }
    );

    // 5. Commit — both booking and payment are saved together
    await session.commitTransaction();
    session.endSession();

    return { booking, payment };
  } catch (error) {
    // If anything fails, roll back both booking and payment
    await session.abortTransaction();
    session.endSession();
    throw error;
  }
};

// Get all bookings for a specific user
const getUserBookings = async (userId) => {
  const bookings = await Booking.find({ userId })
    .populate("serviceId", "name duration price category image")
    .sort({ createdAt: -1 });
  return bookings;
};

// Get a single booking — only the owner can see it
const getBookingById = async (bookingId, userId) => {
  const booking = await Booking.findById(bookingId)
    .populate("serviceId", "name description duration price category image")
    .populate("userId", "name email phone");

  if (!booking) {
    throw new ApiError(404, "Booking not found.");
  }

  // Security check: make sure the logged-in user owns this booking
  if (booking.userId._id.toString() !== userId.toString()) {
    throw new ApiError(403, "You are not authorized to view this booking.");
  }

  return booking;
};

// Cancel a booking (only if it is still Confirmed)
const cancelBooking = async (bookingId, userId) => {
  const booking = await Booking.findById(bookingId);

  if (!booking) {
    throw new ApiError(404, "Booking not found.");
  }

  if (booking.userId.toString() !== userId.toString()) {
    throw new ApiError(403, "You are not authorized to cancel this booking.");
  }

  if (booking.bookingStatus === BOOKING_STATUS.COMPLETED) {
    throw new ApiError(400, "Completed bookings cannot be cancelled.");
  }

  if (booking.bookingStatus === BOOKING_STATUS.CANCELLED) {
    throw new ApiError(400, "This booking is already cancelled.");
  }

  booking.bookingStatus = BOOKING_STATUS.CANCELLED;
  booking.paymentStatus = PAYMENT_STATUS.REFUNDED;
  await booking.save();

  // Also update the related payment record
  await Payment.findOneAndUpdate(
    { bookingId: booking._id },
    { status: PAYMENT_STATUS.REFUNDED }
  );

  return booking;
};

module.exports = { createBooking, getUserBookings, getBookingById, cancelBooking };
