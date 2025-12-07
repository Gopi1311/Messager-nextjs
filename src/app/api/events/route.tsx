import { EventController } from "../../../controllers/event.controller";
import { apiHandler } from "../../../lib/api-handler";

export const POST = apiHandler(EventController.create);
export const GET = apiHandler(EventController.list);
