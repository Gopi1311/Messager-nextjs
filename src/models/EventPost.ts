import mongoose from "mongoose";

const eventSchema = new mongoose.Schema(
  {
    name: { type: String, required: true ,unique:true},
    message: { type: String, required: true },
  },
  { timestamps: true, versionKey: false }
);

export default mongoose.models.Event || mongoose.model("Event", eventSchema);
