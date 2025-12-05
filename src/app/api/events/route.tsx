import { NextResponse } from "next/server";
import { connectDB } from "../../../lib/db";
import Event from "../../../lib/models/EventPost";

export async function POST(req: Request) {
  try {
    await connectDB();

    const {name,message} = await req.json();
    const isExistEvent = await Event.findOne({name});
    if(isExistEvent){
        return NextResponse.json(
      { success: false, error: "Already event exists" },
      { status: 400 }
    );
    }
    const event = await Event.create({
      name: name,
      message: message,
       createdAt: new Date().toISOString(), 
    });

    return NextResponse.json(
      { success: true, event },
      { status: 201 }
    );
  } catch (err: any) {
    return NextResponse.json(
      { success: false, error: err.message },
      { status: 500 }
    );
  }
}
