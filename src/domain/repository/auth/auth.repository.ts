import { LoginResponseInterface } from "../../datasources/auth/auth.datasource";
import { RegisterUserDto } from "../../dtos";
import { UserEntity } from "../../entities/user/user.entity";

export abstract class AuthRepository {
    abstract login(email: string, password: string): Promise<UserEntity>;
    abstract register(registerUserDto: RegisterUserDto): Promise<UserEntity>;
    abstract validateEmail(email: string): Promise<UserEntity>;
    abstract renewToken(id: string): Promise<UserEntity>;
}
