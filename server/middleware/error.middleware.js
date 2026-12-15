import multer from "multer";

export const notFound = (req, res) => {
  res.status(404).json({
    success: false,
    message: `Route not found: ${req.originalUrl}`,
  });
};

export const errorHandler = (err, req, res, next) => {
  let statusCode = err.statusCode || err.status || 500;

  let message =
    statusCode >= 500
      ? "Internal server error"
      : err.message || "Request failed";

  if (err.name === "ValidationError") {
    statusCode = 400;

    message = Object.values(err.errors)
      .map((error) => error.message)
      .join(", ");
  }

  if (err.code === 11000) {
    statusCode = 409;
    message = "Email already registered";
  }

  if (err.name === "CastError") {
    statusCode = 400;
    message = "Invalid resource ID";
  }

  if (statusCode >= 500) {
    console.error(err);
  }

  res.status(statusCode).json({
    success: false,
    message,
    ...(process.env.NODE_ENV === "development" && {
      stack: err.stack,
    }),
  });

  if (err instanceof multer.MulterError) {
    statusCode = 400;

    message =
      err.code === "LIMIT_FILE_SIZE"
        ? "Image size must not exceed 5 MB"
        : "Invalid image upload";
  }
};