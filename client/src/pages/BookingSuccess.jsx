import { useLocation, Link } from "react-router-dom";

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

const formatPrice = (p) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(p);

const BookingSuccess = () => {
  const location = useLocation();
  const { booking, service } = location.state || {};

  return (
    <div className="success-page">
      <div className="success-card">
        <div className="success-icon">✅</div>

        <h2>Booking Confirmed!</h2>
        <p style={{ color: "var(--text-muted)", marginBottom: "2rem" }}>
          Your session has been successfully booked. We look forward to seeing you!
        </p>

        {booking && (
          <div
            style={{
              background: "var(--off-white)",
              borderRadius: "var(--radius-md)",
              padding: "1.5rem",
              marginBottom: "2rem",
              textAlign: "left",
            }}
          >
            {[
              ["Booking ID", booking.bookingId],
              ["Service", service?.name || "Wellness Session"],
              ["Date", formatDate(booking.date)],
              ["Time", `${formatTime(booking.startTime)} – ${formatTime(booking.endTime)}`],
              ["Amount", formatPrice(booking.amount)],
              ["Payment", booking.paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"],
              ["Status", booking.bookingStatus],
            ].map(([label, val]) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  padding: "0.6rem 0",
                  borderBottom: "1px solid var(--light-gray)",
                  fontSize: "0.95rem",
                }}
              >
                <span style={{ color: "var(--text-muted)" }}>{label}</span>
                <span style={{ fontWeight: 600 }}>{val}</span>
              </div>
            ))}
          </div>
        )}

        <div style={{ display: "flex", gap: "1rem", justifyContent: "center", flexWrap: "wrap" }}>
          <Link to="/dashboard" className="btn btn-primary">
            Go to Dashboard
          </Link>
          <Link to="/services" className="btn btn-outline">
            Book Another
          </Link>
        </div>
      </div>
    </div>
  );
};

export default BookingSuccess;
