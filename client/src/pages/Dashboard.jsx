import { useEffect, useState } from "react";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";
import BookingCard from "../components/BookingCard.jsx";
import Loader from "../components/Loader.jsx";
import Modal from "../components/Modal.jsx";
import { Link } from "react-router-dom";
import toast from "react-hot-toast";

const Dashboard = () => {
  const { user } = useAuth();
  const [bookings, setBookings] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState("upcoming");
  const [cancelModal, setCancelModal] = useState({ open: false, bookingId: null });

  useEffect(() => {
    API.get("/bookings/my")
      .then((res) => setBookings(res.data.data))
      .catch(() => toast.error("Failed to load bookings."))
      .finally(() => setLoading(false));
  }, []);

  const handleCancelConfirm = async () => {
    try {
      await API.patch(`/bookings/${cancelModal.bookingId}/cancel`);
      setBookings((prev) =>
        prev.map((b) =>
          b._id === cancelModal.bookingId
            ? { ...b, bookingStatus: "Cancelled", paymentStatus: "Refunded" }
            : b
        )
      );
      toast.success("Booking cancelled.");
    } catch (err) {
      toast.error(err.response?.data?.message || "Cancellation failed.");
    } finally {
      setCancelModal({ open: false, bookingId: null });
    }
  };

  const now = new Date();

  const upcomingBookings = bookings.filter(
    (b) => b.bookingStatus === "Confirmed" && new Date(b.date) >= now
  );
  const pastBookings = bookings.filter(
    (b) => b.bookingStatus === "Completed" || (b.bookingStatus === "Confirmed" && new Date(b.date) < now)
  );
  const cancelledBookings = bookings.filter((b) => b.bookingStatus === "Cancelled");

  const tabs = [
    { key: "upcoming", label: `Upcoming (${upcomingBookings.length})` },
    { key: "past", label: `Past (${pastBookings.length})` },
    { key: "cancelled", label: `Cancelled (${cancelledBookings.length})` },
  ];

  const activeBookings = {
    upcoming: upcomingBookings,
    past: pastBookings,
    cancelled: cancelledBookings,
  }[activeTab];

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>My Dashboard</h1>
          <p>Welcome back, {user?.name} — manage your bookings here</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          {/* Stats Overview */}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
              gap: "1.5rem",
              marginBottom: "2.5rem",
            }}
          >
            {[
              { label: "Total Bookings", value: bookings.length, color: "var(--primary)" },
              { label: "Upcoming", value: upcomingBookings.length, color: "var(--accent)" },
              { label: "Completed", value: pastBookings.length, color: "var(--success)" },
              { label: "Cancelled", value: cancelledBookings.length, color: "var(--danger)" },
            ].map((stat) => (
              <div
                key={stat.label}
                className="card"
                style={{ padding: "1.5rem", textAlign: "center", cursor: "default" }}
              >
                <div
                  style={{
                    fontSize: "2.5rem",
                    fontWeight: 700,
                    color: stat.color,
                    marginBottom: "0.25rem",
                  }}
                >
                  {stat.value}
                </div>
                <div style={{ color: "var(--text-muted)", fontSize: "0.9rem" }}>{stat.label}</div>
              </div>
            ))}
          </div>

          {/* Tabs */}
          <div className="dashboard-tabs">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                className={`tab-btn ${activeTab === tab.key ? "active" : ""}`}
                onClick={() => setActiveTab(tab.key)}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {loading ? (
            <Loader />
          ) : activeBookings.length === 0 ? (
            <div className="empty-state">
              <div className="icon">📭</div>
              <h3>No {activeTab} bookings</h3>
              <p>
                {activeTab === "upcoming"
                  ? "You have no upcoming appointments."
                  : `No ${activeTab} bookings found.`}
              </p>
              {activeTab === "upcoming" && (
                <Link to="/services" className="btn btn-primary" style={{ marginTop: "1.5rem" }}>
                  Book a Session
                </Link>
              )}
            </div>
          ) : (
            <div style={{ display: "flex", flexDirection: "column", gap: "1.25rem" }}>
              {activeBookings.map((booking) => (
                <BookingCard
                  key={booking._id}
                  booking={booking}
                  onCancel={(id) => setCancelModal({ open: true, bookingId: id })}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Cancel Confirmation Modal */}
      <Modal
        isOpen={cancelModal.open}
        title="Cancel Booking"
        message="Are you sure you want to cancel this booking? This action cannot be undone."
        onConfirm={handleCancelConfirm}
        onCancel={() => setCancelModal({ open: false, bookingId: null })}
        confirmText="Yes, Cancel"
        confirmClass="btn-danger"
      />
    </div>
  );
};

export default Dashboard;
