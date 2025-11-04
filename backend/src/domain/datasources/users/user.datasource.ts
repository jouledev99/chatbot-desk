import { UserEntity } from "../../entities/";

export interface GetUsersOptionsInterface {
  id?: string;
  emailValidated?: boolean;
  name?: string;
  email?: string;
  rol?: string;
  state?: boolean;
  deviceToken?: string;
  parkings?: string;
}


export abstract class UserDatasource {
    abstract getAll(options?: GetUsersOptionsInterface): Promise<UserEntity[]>;
    abstract getUserById(id: string): Promise<UserEntity>;
    abstract updateUser(id: string, userData: Partial<UserEntity>): Promise<UserEntity>;

}
