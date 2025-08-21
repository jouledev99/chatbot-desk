import { Router } from "express";
import { ParkingController } from "./parking.controller";
import { ParkingRepositoryImpl } from "../../infrastructure/repositories/parking.repository.impl";
import { MongoParkingDatasource } from "../../infrastructure/datasources/mongo.parking.datasource";

export class ParkingRoutes {
    static get routes(): Router {
        const router = Router();

        const datasource = new MongoParkingDatasource();
        const parkingRepository = new ParkingRepositoryImpl(datasource);
        const parkingController = new ParkingController(parkingRepository);

        router.get("/city/:cityId", parkingController.getByCity);
        router.get("/", parkingController.getAll);
        router.get("/:parkingId", parkingController.getById);
        router.post("/", parkingController.createParking);
        router.put("/:id", parkingController.updateParking);

        return router;
    }
}
