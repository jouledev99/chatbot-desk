import { CityEntity } from "../../domain/entities/city.entity";
import { CityRepository } from "../../domain/repository/city.repository";
import { CityDatasource } from "../../domain/datasources/city.datasource";
import { CreateCityDto } from "../../domain/dtos";

export class CityRepositoryImpl implements CityRepository {
    constructor(private readonly cityDatasource: CityDatasource) {}
    getById(cityId: string): Promise<CityEntity> {
        return this.cityDatasource.getById(cityId);
    }

    saveCity(parking: CreateCityDto): Promise<CityEntity> {
        return this.cityDatasource.saveCity(parking);
    }
    getAll(): Promise<CityEntity[]> {
        return this.cityDatasource.getAll();
    }
}
