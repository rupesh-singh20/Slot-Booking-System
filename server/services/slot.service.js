const Booking = require("../models/Booking");
const { TIME_SLOTS } = require("../constants");

/*
  Returns the list of time slots for a given serviceId and date,
  marking each slot as "available" or "booked".

  Logic:
  1. Start with all 8 standard time slots.
  2. Query bookings for this service + date combination.
  3. Mark slots that already have a booking as unavailable.
  4. If the date is today, also disable past time slots.
*/
const getAvailableSlots = async (serviceId, date) => {
  // Get all confirmed (non-cancelled) bookings for this service on this date
  const startOfDay = new Date(date);
  startOfDay.setHours(0, 0, 0, 0);

  const endOfDay = new Date(date);
  endOfDay.setHours(23, 59, 59, 999);

  const existingBookings = await Booking.find({
    serviceId,
    date: { $gte: startOfDay, $lte: endOfDay },
    bookingStatus: { $ne: "Cancelled" }, // cancelled slots free up again
  });

  // Build a Set of booked start times for quick lookup
  const bookedTimes = new Set(existingBookings.map((b) => b.startTime));

  // Check if the selected date is today
  const today = new Date();
  const isToday =
    new Date(date).toDateString() === today.toDateString();

  const currentHour = today.getHours();
  const currentMinute = today.getMinutes();

  const slots = TIME_SLOTS.map((slot) => {
    const [slotHour, slotMinute] = slot.startTime.split(":").map(Number);

    // If today, disable slots that have already passed
    const isPast =
      isToday &&
      (slotHour < currentHour ||
        (slotHour === currentHour && slotMinute <= currentMinute));

    return {
      ...slot,
      isAvailable: !bookedTimes.has(slot.startTime) && !isPast,
    };
  });

  return slots;
};

module.exports = { getAvailableSlots };
