const formatPrice = (price) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(price);

const formatDate = (dateStr) =>
  new Date(dateStr).toLocaleDateString("en-IN", {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric",
  });

const formatTime = (time) => {
  if (!time) return "";
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${period}`;
};

// Sidebar/card showing the current booking selections before confirmation
const BookingSummary = ({ service, date, slot, paymentMethod }) => {
  return (
    <div className="booking-summary">
      <h3>Booking Summary</h3>

      <div className="summary-row">
        <label>Service</label>
        <span>{service?.name || "—"}</span>
      </div>

      <div className="summary-row">
        <label>Category</label>
        <span>{service?.category || "—"}</span>
      </div>

      <div className="summary-row">
        <label>Duration</label>
        <span>{service?.duration ? `${service.duration} min` : "—"}</span>
      </div>

      <div className="summary-row">
        <label>Date</label>
        <span>{date ? formatDate(date) : "Not selected"}</span>
      </div>

      <div className="summary-row">
        <label>Time</label>
        <span>
          {slot ? `${formatTime(slot.startTime)} – ${formatTime(slot.endTime)}` : "Not selected"}
        </span>
      </div>

      {paymentMethod && (
        <div className="summary-row">
          <label>Payment</label>
          <span>{paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"}</span>
        </div>
      )}

      <div className="summary-row summary-total">
        <label>Total Amount</label>
        <span>{service?.price ? formatPrice(service.price) : "—"}</span>
      </div>
    </div>
  );
};

export default BookingSummary;
