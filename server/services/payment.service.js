const Payment = require("../models/Payment");
const Booking = require("../models/Booking");
const ApiError = require("../utils/ApiError");
const { PAYMENT_STATUS, PAYMENT_METHOD, BOOKING_STATUS } = require("../constants");

/*
  Mock payment flow:
  - COD: Payment stays "Pending" until physical collection.
  - ONLINE: We simulate a payment gateway response.
    In a real app, you'd call Razorpay/Stripe here and verify the signature.
*/
const processPayment = async (bookingId, userId) => {
  const payment = await Payment.findOne({ bookingId }).populate("bookingId");

  if (!payment) {
    throw new ApiError(404, "Payment record not found.");
  }

  if (payment.userId.toString() !== userId.toString()) {
    throw new ApiError(403, "Unauthorized.");
  }

  if (payment.method === PAYMENT_METHOD.COD) {
    // COD stays pending — nothing to process now
    return payment;
  }

  // Mock online payment — simulate 95% success rate
  const isSuccess = Math.random() > 0.05;

  if (isSuccess) {
    payment.status = PAYMENT_STATUS.PAID;
    payment.transactionId = `TXN_${Date.now()}_MOCK`;
    await payment.save();

    // Update booking payment status too
    await Booking.findByIdAndUpdate(bookingId, {
      paymentStatus: PAYMENT_STATUS.PAID,
    });
  } else {
    payment.status = PAYMENT_STATUS.FAILED;
    await payment.save();
    throw new ApiError(402, "Payment failed. Please try again or choose COD.");
  }

  return payment;
};

// Verify payment by bookingObjectId (used after mock payment gateway callback)
const verifyPayment = async (bookingId, transactionId, userId) => {
  const payment = await Payment.findOne({ bookingId });

  if (!payment) {
    throw new ApiError(404, "Payment not found.");
  }

  if (payment.userId.toString() !== userId.toString()) {
    throw new ApiError(403, "Unauthorized.");
  }

  // In a real app: verify the transactionId signature with Razorpay/Stripe SDK
  // Here we just mark it as paid if a transactionId is provided
  payment.status = PAYMENT_STATUS.PAID;
  payment.transactionId = transactionId || `TXN_VERIFIED_${Date.now()}`;
  await payment.save();

  await Booking.findByIdAndUpdate(bookingId, {
    paymentStatus: PAYMENT_STATUS.PAID,
  });

  return payment;
};

module.exports = { processPayment, verifyPayment };
