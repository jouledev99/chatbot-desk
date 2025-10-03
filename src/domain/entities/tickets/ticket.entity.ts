export enum TicketType {
    complaint = "COMPLAINT",
    suggestion = "SUGGESTION",
    other = "OTHER",
}
export enum StatusType {
    created = "CREATED",
    pending = "PENDING",
    in_progress = "IN_PROGRESS",
    resolved = "RESOLVED",
}

export interface TicketOptions {
    phoneOrigin: number;
    clientName: string;
    rate: number;
    comment: string;
    ticketType: TicketType;
    parkingId: string;
    createdAt: number;
    status: StatusType;
}

export class TicketEntity {
    public phoneOrigin: number;
    public clientName: string;
    public rate: number;
    public comment: string;
    public parkingId: string;
    public ticketType: TicketType;
    public createdAt: number;
    public status: StatusType;

    constructor(options: TicketOptions) {
        const {
            phoneOrigin,
            clientName,
            rate,
            comment,
            ticketType = TicketType.other,
            createdAt = Date.now(),
            status,
            parkingId,
        } = options;
        this.phoneOrigin = phoneOrigin;
        this.clientName = clientName;
        this.rate = rate;
        this.comment = comment;
        this.ticketType = ticketType;
        this.parkingId = parkingId;
        this.createdAt = createdAt;
        this.status = status;
    }

    static fromJson = (json: string): TicketEntity => {
        const {
            phoneOrigin,
            clientName,
            rate,
            comment,
            ticketType,
            parkingId,
            createdAt,
            status,
        } = JSON.parse(json);
        const ticket = new TicketEntity({
            createdAt,
            parkingId,
            phoneOrigin,
            clientName,
            rate,
            comment,
            ticketType,
            status,
        });
        return ticket;
    };

    static fromObject = (object: { [key: string]: any }): TicketEntity => {
        const {
            phoneOrigin,
            clientName,
            rate,
            comment,
            ticketType,
            parkingId,
            createdAt,
            status,
        } = object;

        const ticket = new TicketEntity({
            phoneOrigin,
            clientName,
            rate,
            comment,
            ticketType,
            parkingId,
            createdAt,
            status,
        });
        return ticket;
    };
}
