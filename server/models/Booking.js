const mongoose = require("mongoose");
const { BOOKING_STATUS, PAYMENT_STATUS, PAYMENT_METHOD } = require("../constants");

const bookingSchema = new mongoose.Schema(
  {
    bookingId: {
      type: String,
      unique: true,
      required: true,
    },
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    serviceId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Service",
      required: true,
    },
    date: {
      type: Date,
      required: true,
    },
    startTime: {
      type: String, // "09:00"
      required: true,
    },
    endTime: {
      type: String, // "10:00"
      required: true,
    },
    amount: {
      type: Number,
      required: true,
    },
    paymentMethod: {
      type: String,
      enum: Object.values(PAYMENT_METHOD),
      required: true,
    },
    paymentStatus: {
      type: String,
      enum: Object.values(PAYMENT_STATUS),
      default: PAYMENT_STATUS.PENDING,
    },
    bookingStatus: {
      type: String,
      enum: Object.values(BOOKING_STATUS),
      default: BOOKING_STATUS.CONFIRMED,
    },
  },
  { timestamps: true }
);

/*
  DOUBLE-BOOKING PREVENTION:
  This unique compound index ensures that no two bookings can exist
  for the same service on the same date at the same start time.
  Even if two API requests arrive at the exact same millisecond,
  MongoDB will only let one of them succeed — the other gets a
  duplicate key error (code 11000) which we handle gracefully.
*/
bookingSchema.index(
  { serviceId: 1, date: 1, startTime: 1 },
  { unique: true }
);

module.exports = mongoose.model("Booking", bookingSchema);
