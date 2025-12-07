import mongoose from "mongoose";
import Event from "../models/EventPost";
import { AppError } from "../utils/app-error";

export class EventService {
  async createEvent(name: string, message: string) {
    const exists = await Event.findOne({ name });
    if (exists) {
      throw new AppError("Event already exists", 409);
    }

    return Event.create({
      name,
      message,
      createdAt: new Date(),
    });
  }

  async getEvents() {
    return Event.find()
      .sort({ createdAt: -1 })
      .lean();
  }

  async deleteEvent(id: string) {
    if (!mongoose.Types.ObjectId.isValid(id)) {
      throw new AppError("Invalid event ID", 400);
    }

    const deleted = await Event.findByIdAndDelete(id);
    if (!deleted) {
      throw new AppError("Event not found", 404);
    }

    return deleted;
  }
}
