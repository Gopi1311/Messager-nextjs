import { NextResponse } from "next/server";
import { connectDB } from "../lib/db";
import { EventService } from "../services/event.service";
import { AppError } from "../utils/app-error";
import type { CreateEventDTO, EventParams } from "../types/event.types";

const eventService = new EventService();

export class EventController {
  static async create(req: Request): Promise<NextResponse> {
    await connectDB();

    let body: CreateEventDTO;
    try {
      body = (await req.json()) as CreateEventDTO;
    } catch {
      throw new AppError("Invalid JSON body", 400);
    }

    const { name, message } = body;
    if (!name || !message) {
      throw new AppError("Name and message are required", 400);
    }

    const event = await eventService.createEvent(name, message);

    return NextResponse.json(
      { success: true, data: event },
      { status: 201 }
    );
  }

  static async list(): Promise<NextResponse> {
    await connectDB();
    const events = await eventService.getEvents();

    return NextResponse.json(
      { success: true, data: events },
      { status: 200 }
    );
  }

  static async delete(
    _req: Request,
    { params }: { params: EventParams }
  ): Promise<NextResponse> {
    await connectDB();

    await eventService.deleteEvent(params.id);

    return NextResponse.json(
      { success: true, message: "Event deleted successfully" },
      { status: 200 }
    );
  }
}
