const { getAvailableSlots } = require("../services/slot.service");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// GET /api/slots/available?serviceId=xxx&date=2024-07-15
const getSlots = async (req, res, next) => {
  try {
    const { serviceId, date } = req.query;

    if (!serviceId || !date) {
      throw new ApiError(400, "serviceId and date are required query parameters.");
    }

    // Validate the date
    const selectedDate = new Date(date);
    if (isNaN(selectedDate.getTime())) {
      throw new ApiError(400, "Invalid date format. Use YYYY-MM-DD.");
    }

    // Prevent booking dates more than 3 days out
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const maxDate = new Date(today);
    maxDate.setDate(maxDate.getDate() + 3);

    if (selectedDate < today || selectedDate > maxDate) {
      throw new ApiError(400, "Date must be within the next 3 days.");
    }

    const slots = await getAvailableSlots(serviceId, date);
    return ApiResponse(res, 200, "Slots fetched successfully.", slots);
  } catch (error) {
    next(error);
  }
};

module.exports = { getSlots };
