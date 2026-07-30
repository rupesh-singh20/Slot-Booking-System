// All available time slots for booking
const TIME_SLOTS = [
  { startTime: "09:00", endTime: "10:00", label: "09:00 AM" },
  { startTime: "10:00", endTime: "11:00", label: "10:00 AM" },
  { startTime: "11:00", endTime: "12:00", label: "11:00 AM" },
  { startTime: "12:00", endTime: "13:00", label: "12:00 PM" },
  { startTime: "14:00", endTime: "15:00", label: "02:00 PM" },
  { startTime: "15:00", endTime: "16:00", label: "03:00 PM" },
  { startTime: "16:00", endTime: "17:00", label: "04:00 PM" },
  { startTime: "17:00", endTime: "18:00", label: "05:00 PM" },
];

const BOOKING_STATUS = {
  CONFIRMED: "Confirmed",
  COMPLETED: "Completed",
  CANCELLED: "Cancelled",
};

const PAYMENT_STATUS = {
  PENDING: "Pending",
  PAID: "Paid",
  FAILED: "Failed",
  REFUNDED: "Refunded",
};

const PAYMENT_METHOD = {
  COD: "COD",
  ONLINE: "ONLINE",
};

module.exports = { TIME_SLOTS, BOOKING_STATUS, PAYMENT_STATUS, PAYMENT_METHOD };
