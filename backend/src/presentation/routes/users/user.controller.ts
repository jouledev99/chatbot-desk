import { Request, RequestHandler, Response } from "express";
import { UserEntity } from "../../../domain/entities";
import { UserRepository } from "../../../domain/repository/users/auth.repository";
import { UpdateUserDto } from "../../../domain/dtos/users/update-user.dto";

export class UserController {
  constructor(private readonly UserRepository: UserRepository) {}

  public getAllUsers: RequestHandler = async (req: Request, res: Response) => {
    try {
      const filters = req.query;
      const users = await this.UserRepository.getAll(filters);
      res.status(200).json(users);
    } catch (error) {
      res.status(500).json({ error });
    }
  };

  public getUserById: RequestHandler = async (req: Request, res: Response) => {
    const { id } = req.params;
    try {
      const user = await this.UserRepository.getById(id);
      return res.status(200).json(user);
    } catch (error: any) {
      res.status(404).json({ error });
    }
  };

  public updateUser: RequestHandler = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const [error, updateUserDto] = UpdateUserDto.update(req.body);
      if (error) return res.status(400).json({ message: error });

      const updatedUser = await this.UserRepository.update(
        id,
        updateUserDto!.values
      );

      if (!updatedUser) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      const { password, deviceToken, parkings, ...sanitizedUser } = updatedUser;
      res.status(200).json(sanitizedUser);
    } catch (error) {
      res.status(400).json({ error });
    }
  };

  public deleteUser = async (req: Request, res: Response) => {
    try {
      const { id } = req.params;

      const updatedUser = await this.UserRepository.update(id, {
        state: false,
      });

      if (!updatedUser) {
        return res.status(404).json({ message: "Usuario no encontrado" });
      }

      const { password, deviceToken, parkings, ...sanitizedUser } = updatedUser;

      return res.status(200).json({
        message: "Usuario desactivado correctamente",
        user: sanitizedUser,
      });
    } catch (error) {
      return res
        .status(400)
        .json({ error });
    }
  };
}