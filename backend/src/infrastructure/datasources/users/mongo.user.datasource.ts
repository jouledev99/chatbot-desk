import { UserEntity } from "../../../domain/entities";
import { UserModel } from "../../../data/mongo";
import {
  GetUsersOptionsInterface,
  UserDatasource,
} from "src/domain/datasources/users/user.datasource";

export class MongoUserDatasource implements UserDatasource {
  async getAll(options?: GetUsersOptionsInterface): Promise<UserEntity[]> {
    const query: any = {};
    if (options?.id) query._id = options.id;
    if (options?.emailValidated !== undefined)
      query.emailValidated = options.emailValidated;
    if (options?.name) query.name = options.name;
    if (options?.email) query.email = options.email;
    if (options?.rol) query.rol = options.rol;
    if (options?.state !== undefined) query.state = options.state;
    if (options?.deviceToken) query.deviceToken = options.deviceToken;
    if (options?.parkings) query.parkings = options.parkings;

    const users = await UserModel.find(query);
    return users.map(
      (user: { toObject: () => { [x: string]: any; password: any } }) => {
        const { password, ...userWithoutPassword } = user.toObject();
        return userWithoutPassword;
      }
    );
  }

  async getUserById(id: string): Promise<UserEntity> {
    const userDB = await UserModel.findById(id);

    if (!userDB) throw new Error("No user found with that ID");
    const user = UserEntity.fromObject(userDB);
    const { password, ...userWithoutPassword } = user;
    return userWithoutPassword as UserEntity;
  }

  async updateUser(
    id: string,
    userData: Partial<UserEntity>
  ): Promise<UserEntity> {
    const updatedUser = await UserModel.findByIdAndUpdate(id, userData, {
      new: true,
    });
    console.log("Resultado del findByIdAndUpdate:", updatedUser);

    if (!updatedUser) throw new Error("No user found with that ID");

    // 🔥 Retorna el documento directamente para probar
    const { password, ...userWithoutPassword } = updatedUser.toObject();
    return userWithoutPassword as UserEntity;
  }
}
