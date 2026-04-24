import { AppError } from "./AppError.js";

export const LOG_LEVELS = ["info", "warn", "error"];

const parsePositiveInt = (value, fallback, { min = 1, max = Infinity } = {}) => {
  if (value === undefined || value === null || value === "") return fallback;
  const n = Number.parseInt(String(value), 10);
  if (!Number.isFinite(n) || n < min || n > max) {
    throw new AppError(`Invalid integer: expected ${min}–${max}`, 400);
  }
  return n;
};

/**
 * Builds MongoDB filter + list options from Express query object.
 * @param {Record<string, string | undefined>} query
 */
export function buildLogListQuery(query) {
  const level = query.level?.trim();
  const search = query.search?.trim();
  const start = query.start?.trim();
  const end = query.end?.trim();
  const sortRaw = (query.sort ?? "desc").toString().toLowerCase();
  const page = parsePositiveInt(query.page, 1, { min: 1, max: 1_000_000 });
  const limit = parsePositiveInt(query.limit, 10, { min: 1, max: 100 });

  if (level && !LOG_LEVELS.includes(level)) {
    throw new AppError(`Invalid level. Allowed: ${LOG_LEVELS.join(", ")}`, 400);
  }

  if (sortRaw !== "asc" && sortRaw !== "desc") {
    throw new AppError('Invalid sort. Use "asc" or "desc"', 400);
  }

  const filter = {};

  if (level) filter.level = level;

  if (search) {
    filter.message = { $regex: escapeRegex(search), $options: "i" };
  }

  const range = {};
  if (start) {
    const d = new Date(start);
    if (Number.isNaN(d.getTime())) throw new AppError("Invalid start date", 400);
    range.$gte = d;
  }
  if (end) {
    const d = new Date(end);
    if (Number.isNaN(d.getTime())) throw new AppError("Invalid end date", 400);
    range.$lte = d;
  }
  if (Object.keys(range).length) filter.timestamp = range;

  const skip = (page - 1) * limit;
  const sort = { timestamp: sortRaw === "asc" ? 1 : -1 };

  return { filter, options: { sort, skip, limit, page } };
}

function escapeRegex(s) {
  return s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
