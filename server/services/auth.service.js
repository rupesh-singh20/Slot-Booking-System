const jwt = require("jsonwebtoken");
const User = require("../models/User");
const ApiError = require("../utils/ApiError");

// Generate a JWT token for a given user ID
const generateToken = (userId) => {
  return jwt.sign({ id: userId }, process.env.JWT_SECRET, {
    expiresIn: process.env.JWT_EXPIRES_IN || "7d",
  });
};

const registerUser = async ({ name, email, password, phone }) => {
  // Check if user already exists
  const existingUser = await User.findOne({ email });
  if (existingUser) {
    throw new ApiError(400, "An account with this email already exists.");
  }

  // Create user — password gets hashed by the pre-save hook in User model
  const user = await User.create({
    name,
    email,
    passwordHash: password,
    phone: phone || "",
  });

  const token = generateToken(user._id);

  return { user, token };
};

const loginUser = async ({ email, password }) => {
  // Find user and include passwordHash (excluded by default in toJSON)
  const user = await User.findOne({ email }).select("+passwordHash");
  if (!user) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const isMatch = await user.comparePassword(password);
  if (!isMatch) {
    throw new ApiError(401, "Invalid email or password.");
  }

  const token = generateToken(user._id);

  return { user, token };
};

module.exports = { registerUser, loginUser };
