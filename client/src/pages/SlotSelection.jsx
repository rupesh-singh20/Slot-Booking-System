import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useAuth } from "../context/AuthContext.jsx";
import SlotSelector from "../components/SlotSelector.jsx";
import Loader from "../components/Loader.jsx";
import toast from "react-hot-toast";

// Build next 3 available booking dates
const getNext3Days = () => {
  const days = [];
  for (let i = 0; i < 3; i++) {
    const d = new Date();
    d.setDate(d.getDate() + i);
    days.push(d);
  }
  return days;
};

const formatDateKey = (date) => date.toISOString().split("T")[0];

const SlotSelection = () => {
  const { serviceId } = useParams();
  const navigate = useNavigate();
  const { isLoggedIn } = useAuth();

  const [service, setService] = useState(null);
  const [dates] = useState(getNext3Days());
  const [selectedDate, setSelectedDate] = useState(dates[0]);
  const [slots, setSlots] = useState([]);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [loadingService, setLoadingService] = useState(true);
  const [loadingSlots, setLoadingSlots] = useState(false);

  // Load service info
  useEffect(() => {
    API.get(`/services/${serviceId}`)
      .then((res) => setService(res.data.data))
      .catch(() => toast.error("Service not found."))
      .finally(() => setLoadingService(false));
  }, [serviceId]);

  // Load slots whenever date changes
  useEffect(() => {
    if (!serviceId || !selectedDate) return;
    setLoadingSlots(true);
    setSelectedSlot(null);

    API.get(`/slots/available?serviceId=${serviceId}&date=${formatDateKey(selectedDate)}`)
      .then((res) => setSlots(res.data.data))
      .catch(() => toast.error("Failed to load slots."))
      .finally(() => setLoadingSlots(false));
  }, [serviceId, selectedDate]);

  const handleContinue = () => {
    if (!selectedSlot) {
      toast.error("Please select a time slot.");
      return;
    }

    // If not logged in, redirect to login and pass booking data via location state
    if (!isLoggedIn) {
      navigate("/login", {
        state: {
          from: { pathname: `/book/${serviceId}/confirm` },
          bookingData: {
            serviceId,
            date: formatDateKey(selectedDate),
            slot: selectedSlot,
          },
        },
      });
      return;
    }

    // Navigate to confirmation page with booking data in state
    navigate(`/book/${serviceId}/confirm`, {
      state: {
        bookingData: {
          serviceId,
          date: formatDateKey(selectedDate),
          slot: selectedSlot,
          service,
        },
      },
    });
  };

  if (loadingService) return <Loader fullPage />;

  return (
    <div>
      <div className="page-header">
        <div className="container">
          <h1>Select a Slot</h1>
          <p>{service?.name}</p>
        </div>
      </div>

      <section className="section">
        <div className="container" style={{ maxWidth: 800 }}>
          {/* Step indicator */}
          <div className="steps">
            <div className="step done">
              <div className="step-number">✓</div>
              <div className="step-label">Service</div>
            </div>
            <div className="step-line"></div>
            <div className="step active">
              <div className="step-number">2</div>
              <div className="step-label">Choose Slot</div>
            </div>
            <div className="step-line"></div>
            <div className="step">
              <div className="step-number">3</div>
              <div className="step-label">Confirm</div>
            </div>
            <div className="step-line"></div>
            <div className="step">
              <div className="step-number">4</div>
              <div className="step-label">Payment</div>
            </div>
          </div>

          {/* Date Selector */}
          <h3 style={{ marginBottom: "1rem", color: "var(--dark-gray)" }}>
            Select a Date
          </h3>
          <div className="date-selector">
            {dates.map((date) => (
              <button
                key={date.toDateString()}
                className={`date-btn ${selectedDate.toDateString() === date.toDateString() ? "active" : ""}`}
                onClick={() => setSelectedDate(date)}
              >
                <div className="day-name">
                  {date.toLocaleDateString("en-IN", { weekday: "short" })}
                </div>
                <div className="day-number">{date.getDate()}</div>
                <div className="month-name">
                  {date.toLocaleDateString("en-IN", { month: "short" })}
                </div>
                {date.toDateString() === new Date().toDateString() && (
                  <div style={{ fontSize: "0.7rem", marginTop: "2px", color: "inherit", opacity: 0.8 }}>
                    Today
                  </div>
                )}
              </button>
            ))}
          </div>

          {/* Slot Selector */}
          <h3 style={{ marginBottom: "1rem", color: "var(--dark-gray)" }}>
            Available Time Slots
          </h3>

          {loadingSlots ? (
            <Loader />
          ) : (
            <SlotSelector
              slots={slots}
              selectedSlot={selectedSlot}
              onSelect={setSelectedSlot}
            />
          )}

          {/* Slot Legend */}
          <div
            style={{
              display: "flex",
              gap: "1.5rem",
              marginTop: "1.5rem",
              fontSize: "0.85rem",
              color: "var(--text-muted)",
            }}
          >
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  border: "2px solid var(--primary)",
                  borderRadius: "4px",
                  background: "var(--primary)",
                  display: "inline-block",
                }}
              ></span>
              Selected
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  border: "2px solid var(--light-gray)",
                  borderRadius: "4px",
                  background: "var(--light-gray)",
                  display: "inline-block",
                }}
              ></span>
              Booked
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.5rem" }}>
              <span
                style={{
                  width: 16,
                  height: 16,
                  border: "2px solid var(--light-gray)",
                  borderRadius: "4px",
                  background: "white",
                  display: "inline-block",
                }}
              ></span>
              Available
            </span>
          </div>

          <button
            className="btn btn-primary btn-lg"
            style={{ marginTop: "2rem", width: "100%" }}
            onClick={handleContinue}
            disabled={!selectedSlot}
          >
            Continue to Booking →
          </button>
        </div>
      </section>
    </div>
  );
};

export default SlotSelection;
