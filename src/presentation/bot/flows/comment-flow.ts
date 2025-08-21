import { addKeyword, EVENTS } from "@builderbot/bot";
import { BaileysProvider as Provider } from "@builderbot/provider-baileys";
import { MemoryDB as Database } from "@builderbot/bot";
import { EmailService } from "../../../presentation/email/email.service";
import { SendEmailComment } from "../../../domain/use-cases/email/send-email-comment";
import { ParkingEntity } from "../../../domain/entities/parking.entity";
import { strings } from "../../../config/strings";
import { CityEntity } from "../../../domain/entities/city.entity";
import { SendMessageComment } from "../../../domain/use-cases/messages/send-message-comment";
import { MessageService } from "../../messages/message.service";
import { envs } from "../../../config/plugins/envs.plugin";

const emailService = new EmailService();
const messageService = new MessageService();

export const commentFlow = addKeyword<Provider, Database>(EVENTS.ACTION).addAnswer(
    strings.es.whatsappBot.makeComment,
    { capture: true },
    async (ctx, { state, flowDynamic, endFlow, globalState }) => {
        //await flowDynamic(strings.es.whatsappBot.messageDelivered);
        //TODO: SAVE COMMENT

        //SEND EMAIL
        const parking: ParkingEntity = state.get("selectedParking");
        const type: string = state.get("type");
        const city: CityEntity = state.get("selectedCity");

        const title = `${type.toUpperCase()} ${parking.name}, ${city.name}, ${city.state}`;

        new SendEmailComment(emailService).execute(
            envs.ADMON_MAIL,
            envs.ADMON_MAIL,
            title,
            emailHTML(ctx.from, title, ctx.body)
        );

        new SendMessageComment(messageService).execute(envs.ADMON_PHONE, title, ctx.body, ctx.from);
        state.clear();
        globalState.clear();
        return endFlow(strings.es.whatsappBot.messageDelivered);
    }
);

const emailHTML = (phone: string, title: string, body: string): string =>
    `
<!DOCTYPE html>
<html lang="es">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Correo Atractivo</title>
</head>
<body style="margin: 0; padding: 0; font-family: Arial, sans-serif; background-color: #11145c;">
    <table width="100%" cellpadding="0" cellspacing="0" border="0" style="background-color: #11145c; padding: 20px;">
        <tr>
            <td align="center">
                <table width="600" cellpadding="0" cellspacing="0" border="0" style="background-color: #3c3c3c; border-radius: 8px; padding: 20px; box-shadow: 0 4px 10px rgba(0, 0, 0, 0.1);">
                    <!-- Header -->
                    <tr>
                        <td align="center" style="padding: 20px 0;">
                            <img src="https://accessone.com.mx/images/logo.jpg" alt="Logo" style="max-width: 150px; width: 100%; height: auto;">
                        </td>
                    </tr>
                    <!-- Title -->
                    <tr>
                        <td align="center" style="font-size: 28px; color: #ffcc0a; margin: 20px 0; text-align: center; font-weight: bold;">
                            <!-- Variable de TypeScript: título -->
                            ${title}
                        </td>
                    </tr>
                    <!-- Body Text -->
                    <tr>
                        <td style="font-size: 20px; color: #FFFFFF; margin: 20px 0; line-height: 1.6; text-align: justify; font-weight: bold;">
                            Haz recibido un nuevo comentario, por favor brinda atencion lo antes posible al cliente:\n
                        </td>
                    </tr>
                    <tr>
                        <td style="font-size: 20px; color: #FFFFFF; margin: 20px 0; line-height: 1.6; text-align: justify;font-weight: bold;">
                            ${phone}
                        </td>
                    </tr>
                    <tr>
                        <td style="font-size: 18px; color: #FFFFFF; margin: 20px 0; line-height: 1.6; text-align: justify;">
                            ${body}
                        </td>
                    </tr>
                    <!-- Button -->
                    <tr>
                        <td align="center" style="padding: 20px 0;">
                            <a href="https://wa.me/${phone}" style="display: inline-block; background-color: #00b300; color: #000000; padding: 12px 25px; text-decoration: none; border-radius: 5px; font-size: 18px; font-weight: bold;">
                                Enviar WhatsApp
                            </a>
                        </td>
                    </tr>
                    <!-- Footer -->
                    <tr>
                        <td align="center" style="font-size: 14px; color: #ffcc0a; margin-top: 40px;">
                            <p>Si tienes alguna pregunta, no dudes en contactarnos.</p>
                            <p><a href="https://accessone.com.mx" style="color: #ffff8a; text-decoration: none; font-weight: bold;">Visita nuestro sitio web</a></p>
                        </td>
                    </tr>
                </table>
            </td>
        </tr>
    </table>
</body>
</html>
`;
