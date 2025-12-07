import { NextResponse } from "next/server";
import { AppError } from "../utils/app-error";

type ApiHandler<Args extends unknown[]> = (
  ...args: Args
) => Promise<NextResponse>;

export function apiHandler<Args extends unknown[]>(
  handler: ApiHandler<Args>
) {
  return async (...args: Args): Promise<NextResponse> => {
    try {
      return await handler(...args);
    } catch (error) {
      console.error("API Error:", error);

      if (error instanceof AppError) {
        return NextResponse.json(
          { success: false, error: error.message },
          { status: error.statusCode }
        );
      }

      return NextResponse.json(
        { success: false, error: "Internal server error" },
        { status: 500 }
      );
    }
  };
}
