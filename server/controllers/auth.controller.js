const { registerUser, loginUser } = require("../services/auth.service");
const ApiResponse = require("../utils/ApiResponse");

const register = async (req, res, next) => {
  try {
    const { name, email, password, phone } = req.body;
    const { user, token } = await registerUser({ name, email, password, phone });
    return ApiResponse(res, 201, "Account created successfully.", { user, token });
  } catch (error) {
    next(error);
  }
};

const login = async (req, res, next) => {
  try {
    const { email, password } = req.body;
    const { user, token } = await loginUser({ email, password });
    return ApiResponse(res, 200, "Logged in successfully.", { user, token });
  } catch (error) {
    next(error);
  }
};

// Returns the currently logged-in user's profile
const getMe = async (req, res, next) => {
  try {
    return ApiResponse(res, 200, "User profile fetched.", req.user);
  } catch (error) {
    next(error);
  }
};

module.exports = { register, login, getMe };
