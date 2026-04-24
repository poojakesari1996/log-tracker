import { AppError } from "./AppError.js";
import { LOG_LEVELS } from "./logQueryBuilder.js";

/**
 * @param {unknown} body
 * @returns {{ level: string; message: string; timestamp: Date }}
 */
export function validateCreateLogBody(body) {
  if (!body || typeof body !== "object" || Array.isArray(body)) {
    throw new AppError("Request body must be a JSON object", 400);
  }

  const { level, message, timestamp } = body;

  if (level === undefined || level === null || level === "") {
    throw new AppError("level is required", 400);
  }
  if (typeof level !== "string" || !LOG_LEVELS.includes(level)) {
    throw new AppError(`level must be one of: ${LOG_LEVELS.join(", ")}`, 400);
  }

  if (message === undefined || message === null) {
    throw new AppError("message is required", 400);
  }
  if (typeof message !== "string" || message.trim().length === 0) {
    throw new AppError("message must be a non-empty string", 400);
  }

  let ts;
  if (timestamp === undefined || timestamp === null || timestamp === "") {
    ts = new Date();
  } else if (typeof timestamp === "string" || typeof timestamp === "number") {
    ts = new Date(timestamp);
  } else {
    throw new AppError("timestamp must be an ISO string or number", 400);
  }
  if (Number.isNaN(ts.getTime())) {
    throw new AppError("timestamp is invalid", 400);
  }

  return { level, message: message.trim(), timestamp: ts };
}
