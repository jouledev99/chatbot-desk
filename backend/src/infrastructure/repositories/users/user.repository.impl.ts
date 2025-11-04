import { UserRepository } from "../../../domain/repository/users/auth.repository";
import { UserEntity } from "../../../domain/entities";
import {
  GetUsersOptionsInterface,
  UserDatasource,
} from "../../../domain/datasources/users/user.datasource";

export class UserRepositoryImpl implements UserRepository {
  constructor(
    private readonly userDatasource: UserDatasource //<---
  ) {}
  getAll(options?: GetUsersOptionsInterface): Promise<UserEntity[]> {
    return this.userDatasource.getAll(options);
  }
  getById(id: string): Promise<UserEntity> {
    return this.userDatasource.getUserById(id);
  }
  async update(id: string, userData: Partial<UserEntity>): Promise<UserEntity> {
    return this.userDatasource.updateUser(id, userData);
  }
}
