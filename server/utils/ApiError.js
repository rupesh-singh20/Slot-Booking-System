// Custom error class so we can attach a status code to any error
class ApiError extends Error {
  constructor(statusCode, message) {
    super(message);
    this.statusCode = statusCode;
    this.isOperational = true; // marks it as a known/expected error
  }
}

module.exports = ApiError;
