import { StatusType, TicketType } from "../../../domain/entities";

interface UpdateTicketDtoInterface {
    rate?: number;
    comment?: string;
    ticketType?: TicketType;
    status?: StatusType;
}


export class UpdateTicketDto {
    private constructor(public readonly updateTicketDto: UpdateTicketDtoInterface) {}

    get values() {
        const returnObj: { [key: string]: any } = {};
        if (this.updateTicketDto.rate) returnObj.rate = this.updateTicketDto.rate;
        if (this.updateTicketDto.comment) returnObj.comment = this.updateTicketDto.comment;
        if (this.updateTicketDto.ticketType) returnObj.ticketType = this.updateTicketDto.ticketType;
        if (this.updateTicketDto.status) returnObj.status = this.updateTicketDto.status;
        return returnObj;
    }

    static update(props: { [key: string]: any }): [string?, UpdateTicketDto?] {
        const { rate, comment, ticketType, status } = props;

        // if (!name || !address || !city || !rate) return ["You're missing some property", undefined];
        return [undefined, new UpdateTicketDto({ rate, comment, ticketType, status })];
    }
}