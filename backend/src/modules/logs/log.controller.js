import * as service from "./log.service.js";

const ok = (res, { status = 200, data, meta = null }) => {
  res.status(status).json({ success: true, data, meta });
};

export const createLog = async (req, res, next) => {
  try {
    const log = await service.addLog(req.body);
    ok(res, { status: 201, data: log, meta: null });
  } catch (err) {
    next(err);
  }
};

export const fetchLogs = async (req, res, next) => {
  try {
    const { data, meta } = await service.getLogs(req.query);
    ok(res, { data, meta });
  } catch (err) {
    next(err);
  }
};
