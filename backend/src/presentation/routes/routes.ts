import { Router } from "express";
import { requireAuthenticated, requireAdministrator } from "../middleware/access";
import { ParkingRoutes } from "./parkings/parking.routes";
import { CityRoutes } from "./cities/city.routes";
import { AuthRoutes } from "./auth/auth.routes";
import { TicketRoutes } from "./tickets/ticket.routes";
import { UserRoutes } from "./users/user.routes"; // Added

export class AppRoutes {
    static get routes(): Router {
        const router = Router();

        router.use("/parkings", requireAuthenticated, ParkingRoutes.routes);
        router.use("/cities", requireAuthenticated, CityRoutes.routes);
        router.use("/auth", AuthRoutes.routes);
        router.use("/tickets", requireAuthenticated, TicketRoutes.routes);
        router.use("/users", requireAuthenticated, requireAdministrator, UserRoutes.routes); // Added

        return router;
    }
}
