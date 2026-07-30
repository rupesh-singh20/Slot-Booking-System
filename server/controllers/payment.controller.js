const { processPayment, verifyPayment } = require("../services/payment.service");
const ApiResponse = require("../utils/ApiResponse");

// POST /api/payments/create — called right after a booking is created
const createPayment = async (req, res, next) => {
  try {
    const { bookingId } = req.body;
    const payment = await processPayment(bookingId, req.user._id);
    return ApiResponse(res, 200, "Payment processed.", payment);
  } catch (error) {
    next(error);
  }
};

// POST /api/payments/verify — called after payment gateway redirect (for ONLINE)
const verifyUserPayment = async (req, res, next) => {
  try {
    const { bookingId, transactionId } = req.body;
    const payment = await verifyPayment(bookingId, transactionId, req.user._id);
    return ApiResponse(res, 200, "Payment verified successfully.", payment);
  } catch (error) {
    next(error);
  }
};

module.exports = { createPayment, verifyUserPayment };
