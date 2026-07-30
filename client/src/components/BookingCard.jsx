import { Link } from "react-router-dom";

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
  const [h, m] = time.split(":");
  const hour = parseInt(h);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${period}`;
};

// Status badge color mapping
const statusColor = {
  Confirmed: "badge-primary",
  Completed: "badge-info",
  Cancelled: "badge-danger",
};

const paymentColor = {
  Pending: "badge-warning",
  Paid: "badge-success",
  Failed: "badge-danger",
  Refunded: "badge-info",
};

const BookingCard = ({ booking, onCancel }) => {
  const service = booking.serviceId;
  const canCancel = booking.bookingStatus === "Confirmed";

  return (
    <div className={`booking-card ${booking.bookingStatus.toLowerCase()}`}>
      <div className="booking-card-header">
        <div>
          <h4 style={{ marginBottom: "0.25rem", color: "var(--dark-gray)" }}>
            {service?.name || "Service"}
          </h4>
          <span className="booking-id">#{booking.bookingId}</span>
        </div>
        <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
          <span className={`badge ${statusColor[booking.bookingStatus]}`}>
            {booking.bookingStatus}
          </span>
          <span className={`badge ${paymentColor[booking.paymentStatus]}`}>
            {booking.paymentStatus}
          </span>
        </div>
      </div>

      <div className="booking-info-grid">
        <div className="booking-info-item">
          <label>Date</label>
          <span>{formatDate(booking.date)}</span>
        </div>
        <div className="booking-info-item">
          <label>Time</label>
          <span>{formatTime(booking.startTime)} – {formatTime(booking.endTime)}</span>
        </div>
        <div className="booking-info-item">
          <label>Amount</label>
          <span>{formatPrice(booking.amount)}</span>
        </div>
        <div className="booking-info-item">
          <label>Payment</label>
          <span>{booking.paymentMethod}</span>
        </div>
      </div>

      <div className="booking-card-actions">
        <Link to={`/bookings/${booking._id}`} className="btn btn-outline btn-sm">
          View Details
        </Link>
        {canCancel && onCancel && (
          <button className="btn btn-danger btn-sm" onClick={() => onCancel(booking._id)}>
            Cancel Booking
          </button>
        )}
      </div>
    </div>
  );
};

export default BookingCard;
