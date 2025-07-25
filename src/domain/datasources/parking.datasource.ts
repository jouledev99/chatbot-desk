import { CreateParkingDto } from "../dtos";
import { ParkingEntity } from "../entities/parking.entity";

export abstract class ParkingDatasource {
    abstract saveParking(createParkingDto: CreateParkingDto): Promise<ParkingEntity>;
    abstract getByCity(cityId: string): Promise<ParkingEntity[]>;
    abstract getById(parkingId: string): Promise<ParkingEntity>;

    abstract getAll(): Promise<ParkingEntity[]>;
    abstract updateById(id: string): Promise<ParkingEntity>;
    abstract deleteById(id: string): Promise<ParkingEntity>;
}
