import express from "express";
import cors from "cors";
import logRoutes from "./modules/logs/log.routes.js";
import { requestLogger } from "./middleware/requestLogger.js";
import { jsonSyntaxErrorHandler } from "./middleware/jsonError.js";
import { errorHandler } from "./middleware/errorHandler.js";

const app = express();

app.use(cors());
app.use(express.json());
app.use(requestLogger);

app.get("/health", (req, res) => {
  res.json({ success: true, data: { status: "ok" }, meta: null });
});

app.use("/api/logs", logRoutes);

app.use(jsonSyntaxErrorHandler);

app.use((req, res) => {
  res.status(404).json({
    success: false,
    data: null,
    meta: null,
    error: { message: "Not found" },
  });
});

app.use(errorHandler);

export default app;
