const express = require("express");
const router = express.Router();
const {
  createNewBooking,
  getMyBookings,
  getBooking,
  cancelUserBooking,
} = require("../controllers/booking.controller");
const { protect } = require("../middleware/auth.middleware");

// All booking routes require authentication
router.use(protect);

router.post("/", createNewBooking);
router.get("/my", getMyBookings);
router.get("/:id", getBooking);
router.patch("/:id/cancel", cancelUserBooking);

module.exports = router;
