const _ = require("lodash");
const apiErrorMessages = require('./errorMessages');

class APIError extends Error {
  constructor (statusCode, message, name, opts) {
    opts = opts || {};
    statusCode = parseInt(statusCode);

    if (_.isNaN(statusCode)) {
      throw new Error("Invalid Status Code");
    }

    if (!message) {
      throw new Error("Invalid Error Message");
    }

    const isErrorObject = message instanceof Object;
    const errorMessage = isErrorObject
      ? name
      : message;

    super(errorMessage);

    if (isErrorObject) {
      this.errorInfo = message;
    }

    if (_.isNil(opts.noStack)) {
      this.noStack = false;
    } else {
      this.noStack = !!opts.noStack;
    }
    if (Array.isArray(opts.validation_errors)) {
      this.validation_errors = opts.validation_errors;
    }

    this.statusCode = statusCode;
    this.code = opts.code || this.statusCode;
    this.detail = apiErrorMessages[this.code];
    this.name = name || "APIError";
  }
}

class BadRequestError extends APIError {
  constructor (message, opts) {
    super(400, message || 'BadRequestError', "Bad Request", opts);
  }
}

class InternalServerError extends APIError {
  constructor (message) {
    super(500, message || "Internal Server Error", "InternalServerError");
  }
}

class ForbiddenError extends APIError {
  constructor (message, opts) {
    super(403, message, "Forbidden", opts);
  }
}

class NotFoundError extends APIError {
  constructor (message) {
    super(404, message, "NotFound");
  }
}

class UnauthorizedError extends APIError {
  constructor (message, opts) {
    super(401, message || 'Unauthorized' , "Unauthorized", opts);
  }
}

class ConflictError extends APIError {
  constructor (message, opts) {
    super(409, message, "Conflict", opts);
  }
}

class SessionConflictError extends APIError {
  constructor (message, opts) {
    super(409, message, 'SessionConflictError', opts);
  }
}

class ApiRateLimitExceededError extends APIError {
  constructor (message) {
    super(
      429,
      message || 'ApiRateLimitExceededError',
      "ApiRateLimitExceededError");
  }
}

class AadhaarServerError extends APIError {
  constructor (message = 'Aadhaar Server Error', opts) {
    super(566, message, 'AadhaarServerError', opts);
  }
}

class UserNotFound extends APIError {
  constructor(message = 'User not found', opts) {
    super(404, message, 'UserNameNotFound', opts);
  }
}

class PasswordError extends APIError {
  constructor (message = 'Password Error', opts) {
    super(401, message, 'PasswordError', opts);
  }
}

class AadhaarNotFound extends APIError {
  constructor(message = 'Aadhaar does not exists', opts) {
    super(404, message, 'AadhaarNotFound', opts);
  }
}

class ConflictErrorFound extends APIError {
  constructor (message, opts) {
    super(409, message || 'ConflictError', "Conflict Error", opts);
  }
}




module.exports = {
  APIError,
  BadRequestError,
  InternalServerError,
  ForbiddenError,
  NotFoundError,
  UnauthorizedError,
  ConflictError,
  SessionConflictError,
  ApiRateLimitExceededError,
  AadhaarServerError,
  UserNotFound,
  PasswordError,
  AadhaarNotFound,
  ConflictErrorFound
};
