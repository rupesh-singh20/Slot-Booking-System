import { useEffect, useState } from "react";
import { useParams, useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import Loader from "../components/Loader.jsx";
import Modal from "../components/Modal.jsx";
import toast from "react-hot-toast";

const formatDate = (d) =>
  new Date(d).toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });

const formatTime = (t) => {
  if (!t) return "";
  const [h, m] = t.split(":");
  const hour = parseInt(h);
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour > 12 ? hour - 12 : hour === 0 ? 12 : hour;
  return `${displayHour}:${m} ${period}`;
};

const formatPrice = (p) =>
  new Intl.NumberFormat("en-IN", { style: "currency", currency: "INR", maximumFractionDigits: 0 }).format(p);

const statusColor = { Confirmed: "badge-primary", Completed: "badge-info", Cancelled: "badge-danger" };
const paymentColor = { Pending: "badge-warning", Paid: "badge-success", Failed: "badge-danger", Refunded: "badge-info" };

const BookingDetails = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const [booking, setBooking] = useState(null);
  const [loading, setLoading] = useState(true);
  const [cancelModal, setCancelModal] = useState(false);

  useEffect(() => {
    API.get(`/bookings/${id}`)
      .then((res) => setBooking(res.data.data))
      .catch(() => toast.error("Booking not found."))
      .finally(() => setLoading(false));
  }, [id]);

  const handleCancel = async () => {
    try {
      const res = await API.patch(`/bookings/${id}/cancel`);
      setBooking(res.data.data);
      toast.success("Booking cancelled.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancellation failed.");
    } finally {
      setCancelModal(false);
    }
  };

  if (loading) return <Loader fullPage />;
  if (!booking)
    return (
      <div className="container section">
        <div className="alert alert-error">Booking not found.</div>
        <Link to="/dashboard" className="btn btn-outline" style={{ marginTop: "1rem" }}>
          Back to Dashboard
        </Link>
      </div>
    );

  const service = booking.serviceId;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Booking Details</h1>
          <p>#{booking.bookingId}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 700 }}>
          <div className="card">
            <div className="card-body">
              {/* Service info */}
              <div style={{ display: "flex", gap: "1rem", marginBottom: "2rem", alignItems: "center" }}>
                <img
                  src={service?.image || "https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=200"}
                  alt={service?.name}
                  style={{ width: 80, height: 80, borderRadius: "var(--radius-md)", objectFit: "cover" }}
                />
                <div>
                  <h3 style={{ marginBottom: "0.25rem" }}>{service?.name}</h3>
                  <p style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{service?.category}</p>
                  <div style={{ display: "flex", gap: "0.5rem", marginTop: "0.5rem" }}>
                    <span className={`badge ${statusColor[booking.bookingStatus]}`}>{booking.bookingStatus}</span>
                    <span className={`badge ${paymentColor[booking.paymentStatus]}`}>{booking.paymentStatus}</span>
                  </div>
                </div>
              </div>

              {/* Booking info grid */}
              <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "1.5rem", marginBottom: "2rem" }}>
                {[
                  ["Booking ID", booking.bookingId],
                  ["Date", formatDate(booking.date)],
                  ["Time", `${formatTime(booking.startTime)} – ${formatTime(booking.endTime)}`],
                  ["Duration", `${service?.duration} min`],
                  ["Amount", formatPrice(booking.amount)],
                  ["Payment Method", booking.paymentMethod === "COD" ? "Cash on Delivery" : "Online Payment"],
                  ["Booked By", booking.userId?.name],
                  ["Booked On", new Date(booking.createdAt).toLocaleDateString("en-IN")],
                ].map(([label, value]) => (
                  <div key={label}>
                    <div style={{ fontSize: "0.8rem", color: "var(--text-muted)", marginBottom: "0.25rem", textTransform: "uppercase" }}>
                      {label}
                    </div>
                    <div style={{ fontWeight: 600, color: "var(--dark-gray)" }}>{value}</div>
                  </div>
                ))}
              </div>

              {/* Actions */}
              <div style={{ display: "flex", gap: "1rem" }}>
                <button className="btn btn-outline" onClick={() => navigate("/dashboard")}>
                  ← Back to Dashboard
                </button>
                {booking.bookingStatus === "Confirmed" && (
                  <button className="btn btn-danger" onClick={() => setCancelModal(true)}>
                    Cancel Booking
                  </button>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      <Modal
        isOpen={cancelModal}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking?"
        onConfirm={handleCancel}
        onCancel={() => setCancelModal(false)}
        confirmText="Yes, Cancel"
        confirmClass="btn-danger"
      />
    </div>
  );
};

export default BookingDetails;
