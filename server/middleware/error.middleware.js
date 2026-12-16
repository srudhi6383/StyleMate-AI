import multer from "multer";

export const notFound = (req, res) => {
  return res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  if (res.headersSent) {
    return next(err);
  }

  let statusCode = err.statusCode || err.status || 500;

  if (
    !Number.isInteger(statusCode) ||
    statusCode < 400 ||
    statusCode > 599
  ) {
    statusCode = 500;
  }

  let message =
    statusCode < 500
      ? err.message
      : "Internal server error";

  // Mongoose validation error
  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  // Duplicate document
  if (err.code === 11000) {
    statusCode = 409;
    message = "A record with this value already exists";
  }

  // Invalid MongoDB ID
  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  // Multer upload errors
  if (err instanceof multer.MulterError) {
    statusCode = 400;

    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Image size must not exceed 5 MB"
        : "Invalid image upload";
  }

  // Safe, user-facing AI service errors
  if (
    req.originalUrl.startsWith("/api/ai/") &&
    [502, 503].includes(statusCode)
  ) {
    message =
      statusCode === 503
        ? "AI service is temporarily unavailable. Please try again later."
        : "AI recognition failed. Please try again.";
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  return res.status(statusCode).json({
    success: false,
    message,

    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });
};