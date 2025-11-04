import { GetUsersOptionsInterface } from "src/domain/datasources/users/user.datasource";
import { UserEntity } from "../../../domain/entities";

export abstract class UserRepository {
    //abstract getAll(): Promise<UserEntity[]>;
    abstract getAll(options?: GetUsersOptionsInterface): Promise<UserEntity[]>;
    abstract getById(id: string): Promise<UserEntity>;
    abstract update(id: string, userData: Partial<UserEntity>): Promise<UserEntity>;
}
