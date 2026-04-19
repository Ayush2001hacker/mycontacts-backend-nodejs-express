const { constants } = require("../constants");
const errorhandler = (err, req, res, next) => {
  const statusCode = res.statusCode ? res.statusCode : 500;
  switch (statusCode) {
    case constants.VALIDATION_ERROR:
      res.json({
        title: "An error occurred",
        message: err.message,
        stackTrace: err.stack,
      });
      break;
    case constants.UNAUTHORIZED:
      res.json({
        title: "Unauthorized",
        message: "You are not authorized to access this resource",
        stackTrace: err.stack,
      });
      break;
    case constants.FORBIDDEN:
      res.json({
        title: "Forbidden",
        message: "Access to this resource is forbidden",
        stackTrace: err.stack,
      });
      break;
    case constants.NOT_FOUND:
      res.json({
        title: "Not Found",
        message: "Resource not found",
        stackTrace: err.stack,
      });
      break;
    case constants.SERVER_ERROR:
      res.json({
        title: "Server Error",
        message: "An unexpected error occurred",
        stackTrace: err.stack,
      });
      break;
    default:
      res.json({
        title: "Error",
        message: err.message,
        stackTrace: err.stack,
      });
  }
};

module.exports = errorhandler;
