const { v4: uuidv4 } = require("uuid");

// Generate a short readable booking ID like "KA-A1B2C3D4"
const generateBookingId = () => {
  const uid = uuidv4().replace(/-/g, "").toUpperCase().slice(0, 8);
  return `KA-${uid}`;
};

module.exports = { generateBookingId };
