const Service = require("../models/Service");
const ApiResponse = require("../utils/ApiResponse");
const ApiError = require("../utils/ApiError");

// GET /api/services — return all active services
const getAllServices = async (req, res, next) => {
  try {
    const services = await Service.find({ isActive: true }).sort({ createdAt: -1 });
    return ApiResponse(res, 200, "Services fetched successfully.", services);
  } catch (error) {
    next(error);
  }
};

// GET /api/services/:id — return one service by its ID
const getServiceById = async (req, res, next) => {
  try {
    const service = await Service.findById(req.params.id);
    if (!service || !service.isActive) {
      throw new ApiError(404, "Service not found.");
    }
    return ApiResponse(res, 200, "Service fetched successfully.", service);
  } catch (error) {
    next(error);
  }
};

module.exports = { getAllServices, getServiceById };
