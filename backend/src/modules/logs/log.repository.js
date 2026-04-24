import Log from "./log.model.js";

export const createLog = (data) => Log.create(data);

export const findLogs = async (filter, options) => {
  const { sort, skip, limit } = options;
  const [logs, total] = await Promise.all([
    Log.find(filter).sort(sort).skip(skip).limit(limit).lean(),
    Log.countDocuments(filter),
  ]);
  return { logs, total };
};
