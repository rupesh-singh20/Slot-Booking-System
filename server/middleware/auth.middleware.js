const jwt = require("jsonwebtoken");
const ApiError = require("../utils/ApiError");
const User = require("../models/User");

// This middleware runs on every protected route.
// It checks the Authorization header for a valid JWT token.
const protect = async (req, res, next) => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
      throw new ApiError(401, "Not authorized. Please log in.");
    }

    const token = authHeader.split(" ")[1];

    // Verify the token — throws if expired or invalid
    const decoded = jwt.verify(token, process.env.JWT_SECRET);

    // Attach the user to the request so controllers can use it
    const user = await User.findById(decoded.id);
    if (!user) {
      throw new ApiError(401, "User not found. Please log in again.");
    }

    req.user = user;
    next();
  } catch (error) {
    if (error.name === "JsonWebTokenError" || error.name === "TokenExpiredError") {
      return next(new ApiError(401, "Invalid or expired token. Please log in again."));
    }
    next(error);
  }
};

module.exports = { protect };
