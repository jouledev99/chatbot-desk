import { Router } from "express";
import { ParkingRoutes } from "./parkings/parking.routes";
import { CityRoutes } from "./cities/city.routes";

export class AppRoutes {
    static get routes(): Router {
        const router = Router();

        router.use("/api/parkings", ParkingRoutes.routes);
        router.use("/api/cities", CityRoutes.routes);

        return router;
    }
}
