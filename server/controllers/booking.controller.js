const {
  createBooking,
  getUserBookings,
  getBookingById,
  cancelBooking,
} = require("../services/booking.service");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// POST /api/bookings
const createNewBooking = async (req, res, next) => {
  try {
    const { serviceId, date, startTime, endTime, paymentMethod } = req.body;

    if (!serviceId || !date || !startTime || !endTime || !paymentMethod) {
      throw new ApiError(400, "All fields are required: serviceId, date, startTime, endTime, paymentMethod.");
    }

    const result = await createBooking({
      userId: req.user._id,
      serviceId,
      date,
      startTime,
      endTime,
      paymentMethod,
    });

    return ApiResponse(res, 201, "Booking created successfully.", result);
  } catch (error) {
    next(error);
  }
};

// GET /api/bookings/my
const getMyBookings = async (req, res, next) => {
  try {
    const bookings = await getUserBookings(req.user._id);
    return ApiResponse(res, 200, "Bookings fetched successfully.", bookings);
  } catch (error) {
    next(error);
  }
};

// GET /api/bookings/:id
const getBooking = async (req, res, next) => {
  try {
    const booking = await getBookingById(req.params.id, req.user._id);
    return ApiResponse(res, 200, "Booking fetched successfully.", booking);
  } catch (error) {
    next(error);
  }
};

// PATCH /api/bookings/:id/cancel
const cancelUserBooking = async (req, res, next) => {
  try {
    const booking = await cancelBooking(req.params.id, req.user._id);
    return ApiResponse(res, 200, "Booking cancelled successfully.", booking);
  } catch (error) {
    next(error);
  }
};

module.exports = { createNewBooking, getMyBookings, getBooking, cancelUserBooking };
