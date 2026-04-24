import mongoose from "mongoose";

const logSchema = new mongoose.Schema(
  {
    level: {
      type: String,
      enum: ["info", "warn", "error"],
      required: true,
      index: true,
    },
    message: {
      type: String,
      required: true,
      index: true,
    },
    timestamp: {
      type: Date,
      required: true,
      index: true,
    },
  },
  { timestamps: false }
);

logSchema.index({ level: 1, timestamp: -1 });

export default mongoose.model("Log", logSchema);