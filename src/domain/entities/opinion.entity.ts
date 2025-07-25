export enum OpinionType {
    complaint = "Queja",
    suggestion = "Sugerencia",
    other = "Otro",
}

export interface OpinionOptions {
    phoneOrigin: number;
    clientName: string;
    rate: number;
    comment: string;
    opinionType: OpinionType;
    parkingId: string;
}

export class OpinionEntity {
    public phoneOrigin: number;
    public clientName: string;
    public rate: number;
    public comment: string;
    public parkingId: string;
    public opinionType: OpinionType;

    constructor(options: OpinionOptions) {
        const {
            phoneOrigin,
            clientName,
            rate,
            comment,
            opinionType = OpinionType.other,
            parkingId,
        } = options;
        this.phoneOrigin = phoneOrigin;
        this.clientName = clientName;
        this.rate = rate;
        this.comment = comment;
        this.opinionType = opinionType;
        this.parkingId = parkingId;
    }

    static fromJson = (json: string): OpinionEntity => {
        const { phoneOrigin, clientName, rate, comment, opinionType, parkingId } = JSON.parse(json);
        const opinion = new OpinionEntity({
            parkingId,
            phoneOrigin,
            clientName,
            rate,
            comment,
            opinionType,
        });
        return opinion;
    };
    static fromObject = (object: { [key: string]: any }): OpinionEntity => {
        const { phoneOrigin, clientName, rate, comment, opinionType, parkingId } = object;
        const opinion = new OpinionEntity({
            phoneOrigin,
            clientName,
            rate,
            comment,
            opinionType,
            parkingId,
        });
        return opinion;
    };
}
