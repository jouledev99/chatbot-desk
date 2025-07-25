import { addKeyword, EVENTS } from "@builderbot/bot";
import { BaileysProvider as Provider } from "@builderbot/provider-baileys";
import { MemoryDB as Database } from "@builderbot/bot";
import { NumberEmoji } from "../../../config/strings/emojis.number";
import { MongoCityDatasource } from "../../../infrastructure/datasources/mongo.city.datasource";
import { CityRepositoryImpl } from "../../../infrastructure/repositories/city.repository.impl";
import { CityEntity } from "../../../domain/entities/city.entity";
import { selectParkingsFlow } from "./select-parkings-flow";
import { strings } from "../../../config/strings";
import { welcomeFlow } from "./welcome-flow";

export const flowToCity = addKeyword<Provider, Database>(EVENTS.ACTION)
    .addAction(async (ctx, { flowDynamic, state }) => {
        const datasource = new MongoCityDatasource();
        const cityRepository = new CityRepositoryImpl(datasource);
        const cities = await cityRepository.getAll();
        await state.update({ cities: cities });
        const message = makeCitiesString(cities);
        return await flowDynamic(message);
    })
    .addAction({ capture: true, delay: 800 }, async (ctx, { fallBack, gotoFlow, state }) => {
        const cities: CityEntity[] = state.get("cities");
        const answer = parseInt(ctx.body);
        if (answer === 0) return gotoFlow(welcomeFlow);
        if (!answer || answer > cities.length) {
            return fallBack(strings.es.whatsappBot.chooseValidOption);
        }
        await state.update({ selectedCity: cities[answer - 1] });

        return gotoFlow(selectParkingsFlow);
    });

const makeCitiesString = (cities: CityEntity[]): string => {
    const { chooseCity, backToMainMenu } = strings.es.whatsappBot;

    let citiesList = "";
    cities.forEach((cityEntity, index: number) => {
        if (index + 1 >= cities.length)
            return (citiesList = citiesList + `${NumberEmoji[index + 1]} ${cityEntity.name}`);
        citiesList = citiesList + `${NumberEmoji[index + 1]} ${cityEntity.name}\n`;
    });
    return `${chooseCity}\n${citiesList}\n${backToMainMenu}`;
};
