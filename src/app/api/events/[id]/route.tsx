import { EventController } from "../../../../controllers/event.controller";
import { apiHandler } from "../../../../lib/api-handler";

export const DELETE = apiHandler(EventController.delete);
