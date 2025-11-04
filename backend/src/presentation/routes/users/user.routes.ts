import { Router } from "express";
import { UserController } from "./user.controller";
import { MongoUserDatasource } from "../../../infrastructure/datasources/users/mongo.user.datasource";
import { UserRepositoryImpl } from "../../../infrastructure/repositories/users/user.repository.impl";

export class UserRoutes {
  static get routes(): Router {
    const router = Router();

    const datasource = new MongoUserDatasource();
    const userRepository = new UserRepositoryImpl(datasource);
    const userController = new UserController(userRepository);

    router.get("/", userController.getAllUsers);
    router.get("/:id", userController.getUserById);
    router.put("/:id", userController.updateUser);
    router.delete("/:id", userController.deleteUser);



    return router;
  }
}