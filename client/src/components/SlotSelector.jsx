// Displays a grid of available/booked time slots for a day
const SlotSelector = ({ slots, selectedSlot, onSelect }) => {
  if (!slots || slots.length === 0) {
    return (
      <div className="empty-state">
        <div className="icon">📅</div>
        <h3>No slots available</h3>
        <p>Please try a different date.</p>
      </div>
    );
  }

  return (
    <div className="slots-grid">
      {slots.map((slot) => {
        let className = "slot-btn";
        if (!slot.isAvailable) {
          className += " booked";
        } else if (selectedSlot?.startTime === slot.startTime) {
          className += " selected";
        }

        return (
          <button
            key={slot.startTime}
            className={className}
            onClick={() => slot.isAvailable && onSelect(slot)}
            disabled={!slot.isAvailable}
            title={!slot.isAvailable ? "Already booked" : `Book ${slot.label}`}
          >
            {slot.label}
            {!slot.isAvailable && (
              <span style={{ display: "block", fontSize: "0.7rem", marginTop: "2px" }}>
                Booked
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
};

export default SlotSelector;
