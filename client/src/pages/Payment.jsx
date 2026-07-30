import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../api/axios";
import BookingSummary from "../components/BookingSummary.jsx";
import toast from "react-hot-toast";

const Payment = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const bookingData = location.state?.bookingData;

  const [paymentMethod, setPaymentMethod] = useState("COD");
  const [loading, setLoading] = useState(false);

  if (!bookingData) {
    navigate("/services");
    return null;
  }

  const { service, date, slot } = bookingData;

  const handleConfirmBooking = async () => {
    setLoading(true);
    try {
      // Step 1: Create the booking
      const bookingRes = await API.post("/bookings", {
        serviceId: bookingData.serviceId,
        date,
        startTime: slot.startTime,
        endTime: slot.endTime,
        paymentMethod,
      });

      const { booking, payment } = bookingRes.data.data;

      // Step 2: Process payment
      await API.post("/payments/create", { bookingId: booking._id });

      toast.success("Booking confirmed!");

      // Step 3: Navigate to success page
      navigate("/booking/success", {
        state: { booking, service },
      });
    } catch (err) {
      const msg = err.response?.data?.message || "Booking failed. Please try again.";
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Choose Payment Method</h1>
          <p>Select how you'd like to pay for your session</p>
        </div>
      </div>

      <section className="section">
        <div className="container">
          <div className="steps" style={{ marginBottom: "3rem" }}>
            {["Service", "Slot", "Confirm", "Payment"].map((label, i) => (
              <div key={label} style={{ display: "flex", alignItems: "center" }}>
                <div className={`step ${i < 3 ? "done" : "active"}`}>
                  <div className="step-number">{i < 3 ? "✓" : "4"}</div>
                  <div className="step-label">{label}</div>
                </div>
                {i < 3 && <div className="step-line"></div>}
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 380px", gap: "2rem", alignItems: "start" }}>
            <div className="card">
              <div className="card-body">
                <h3 style={{ marginBottom: "1.5rem", color: "var(--dark-gray)" }}>
                  Payment Options
                </h3>

                <div className="payment-options">
                  {/* Cash on Delivery */}
                  <div
                    className={`payment-option ${paymentMethod === "COD" ? "selected" : ""}`}
                    onClick={() => setPaymentMethod("COD")}
                    role="button"
                    id="payment-cod"
                  >
                    <div className="icon">💵</div>
                    <h4>Cash on Delivery</h4>
                    <p>Pay at the centre when you arrive</p>
                  </div>

                  {/* Online Payment */}
                  <div
                    className={`payment-option ${paymentMethod === "ONLINE" ? "selected" : ""}`}
                    onClick={() => setPaymentMethod("ONLINE")}
                    role="button"
                    id="payment-online"
                  >
                    <div className="icon">💳</div>
                    <h4>Online Payment</h4>
                    <p>Pay securely via UPI, Card, or Net Banking</p>
                  </div>
                </div>

                {paymentMethod === "ONLINE" && (
                  <div className="alert alert-info">
                    <strong>Demo Mode:</strong> This is a mock payment flow. In production, this would redirect to Razorpay/Stripe. Click "Confirm Booking" to simulate a successful payment.
                  </div>
                )}

                {paymentMethod === "COD" && (
                  <div className="alert alert-info">
                    Your slot is reserved now. Payment will be collected at the centre during your visit.
                  </div>
                )}

                <div style={{ display: "flex", gap: "1rem", marginTop: "1.5rem" }}>
                  <button className="btn btn-outline" onClick={() => navigate(-1)}>
                    ← Back
                  </button>
                  <button
                    className="btn btn-primary btn-lg"
                    style={{ flex: 1 }}
                    onClick={handleConfirmBooking}
                    disabled={loading}
                    id="confirm-booking-btn"
                  >
                    {loading ? "Processing..." : `Confirm Booking — ${paymentMethod}`}
                  </button>
                </div>
              </div>
            </div>

            <BookingSummary
              service={service}
              date={date}
              slot={slot}
              paymentMethod={paymentMethod}
            />
          </div>
        </div>
      </section>
    </div>
  );
};

export default Payment;
