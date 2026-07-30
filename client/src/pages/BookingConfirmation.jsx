import { useLocation, useNavigate, useParams } from "react-router-dom";
import BookingSummary from "../components/BookingSummary.jsx";
import toast from "react-hot-toast";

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

const BookingConfirmation = () => {
  const location = useLocation();
  const navigate = useNavigate();

  // bookingData is passed through navigation state from SlotSelection
  const bookingData = location.state?.bookingData;

  if (!bookingData) {
    // User landed here directly without selecting a slot
    navigate("/services");
    return null;
  }

  const { service, date, slot } = bookingData;

  const handleProceed = () => {
    navigate("/book/payment", { state: { bookingData } });
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Confirm Booking</h1>
          <p>Review your booking details before proceeding to payment</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="steps" style={{ marginBottom: "3rem" }}>
            <div className="step done"><div className="step-number">✓</div><div className="step-label">Service</div></div>
            <div className="step-line"></div>
            <div className="step done"><div className="step-number">✓</div><div className="step-label">Slot</div></div>
            <div className="step-line"></div>
            <div className="step active"><div className="step-number">3</div><div className="step-label">Confirm</div></div>
            <div className="step-line"></div>
            <div className="step"><div className="step-number">4</div><div className="step-label">Payment</div></div>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "2rem", alignItems: "start" }}>
            {/* Details card */}
            <div className="card">
              <div className="card-body">
                <h3 style={{ marginBottom: "1.5rem", color: "var(--dark-gray)" }}>
                  Your Booking Details
                </h3>

                <div style={{ display: "flex", gap: "1rem", marginBottom: "1.5rem" }}>
                  <img
                    src={service?.image || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=400"}
                    alt={service?.name}
                    style={{ width: 100, height: 100, borderRadius: "var(--radius-md)", objectFit: "cover" }}
                  />
                  <div>
                    <h4 style={{ color: "var(--primary)", marginBottom: "0.5rem" }}>{service?.name}</h4>
                    <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{service?.category}</p>
                  </div>
                </div>

                <div style={{ background: "var(--off-white)", borderRadius: "var(--radius-md)", padding: "1.5rem" }}>
                  {[
                    ["📅 Date", formatDate(date)],
                    ["🕐 Time", `${formatTime(slot.startTime)} – ${formatTime(slot.endTime)}`],
                    ["⏱ Duration", `${service?.duration} minutes`],
                  ].map(([label, val]) => (
                    <div key={label} style={{ display: "flex", justifyContent: "space-between", padding: "0.6rem 0", borderBottom: "1px solid var(--light-gray)" }}>
                      <span style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{label}</span>
                      <span style={{ fontWeight: 600 }}>{val}</span>
                    </div>
                  ))}
                </div>

                <div style={{ marginTop: "2rem", display: "flex", gap: "1rem" }}>
                  <button className="btn btn-outline" onClick={() => navigate(-1)}>
                    ← Change Slot
                  </button>
                  <button className="btn btn-primary" onClick={handleProceed} style={{ flex: 1 }}>
                    Proceed to Payment →
                  </button>
                </div>
              </div>
            </div>

            {/* Summary sidebar */}
            <BookingSummary service={service} date={date} slot={slot} />
          </div>
        </div>
      </section>
    </div>
  );
};

export default BookingConfirmation;
