import * as repo from "./log.repository.js";
import { buildLogListQuery } from "../../utils/logQueryBuilder.js";
import { validateCreateLogBody } from "../../utils/validateLogBody.js";

export const addLog = async (body) => {
  const payload = validateCreateLogBody(body);
  return repo.createLog(payload);
};

export const getLogs = async (query) => {
  const { filter, options } = buildLogListQuery(query);
  const { logs, total } = await repo.findLogs(filter, options);
  return {
    data: logs,
    meta: {
      total,
      page: options.page,
      limit: options.limit,
    },
  };
};
