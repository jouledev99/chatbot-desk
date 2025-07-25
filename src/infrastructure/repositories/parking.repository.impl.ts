import { ParkingDatasource } from "../../domain/datasources/parking.datasource";
import { CreateParkingDto } from "../../domain/dtos";
import { ParkingEntity } from "../../domain/entities/parking.entity";
import { ParkingRepository } from "../../domain/repository/parking.repository";

export class ParkingRepositoryImpl implements ParkingRepository {
    constructor(private readonly parkingDatasource: ParkingDatasource) {}
    getById(parkingId: string): Promise<ParkingEntity> {
        return this.parkingDatasource.getById(parkingId);
    }
    getAll(): Promise<ParkingEntity[]> {
        return this.parkingDatasource.getAll();
    }

    updateById(id: string): Promise<ParkingEntity> {
        return this.parkingDatasource.updateById(id);
    }
    deleteById(id: string): Promise<ParkingEntity> {
        return this.parkingDatasource.deleteById(id);
    }

    saveParking(createParkingDto: CreateParkingDto): Promise<ParkingEntity> {
        return this.parkingDatasource.saveParking(createParkingDto);
    }

    getByCity(cityId: string): Promise<ParkingEntity[]> {
        return this.parkingDatasource.getByCity(cityId);
    }
}
