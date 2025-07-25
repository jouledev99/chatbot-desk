import { CreateCityDto } from "../dtos";
import { CityEntity } from "../entities/city.entity";

export abstract class CityDatasource {
    abstract saveCity(createCityDto: CreateCityDto): Promise<CityEntity>;
    abstract getById(cityId: string): Promise<CityEntity>;

    abstract getAll(): Promise<CityEntity[]>;
}
