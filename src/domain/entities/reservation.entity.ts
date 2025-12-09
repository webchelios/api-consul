export enum ReservationStatus {
    pending = "pending",
    confirmed = "confimed",
    cancelled = "cancelled",
}

interface ReservationOptions {
    id: string;
    professionalId: string;
    officeId: string;
    date: string;
    startTime: string;
    endTime: string;
    status: ReservationStatus;
    createdAt: Date;
    updatedAt: Date;
    note?: string;
    image?: string;
}

export class ReservationEntity {

    public readonly id: string;
    public readonly professionalId: string;
    public readonly officeId: string;
    public readonly date: string;
    public readonly startTime: string;
    public readonly endTime: string;
    public readonly status: ReservationStatus;
    public readonly createdAt: Date;
    public readonly updatedAt: Date;

    constructor (options: ReservationOptions) {
        const {
            id,
            professionalId,
            officeId,
            date,
            startTime,
            endTime,
            status,
            createdAt,
            updatedAt,
            note,
            image
        } = options

        this.id = id,
        this.professionalId = professionalId,
        this.officeId = officeId,
        this.date = date,
        this.startTime = startTime,
        this.endTime = endTime,
        this.status = status,
        this.createdAt = createdAt,
        this.updatedAt = updatedAt,

    }

    static create(params: {
        id: string;
        professionalId: string;
        officeId: string;
        date: string;
        startTime: string;
        endTime: string;
    }) {
        return new ReservationEntity({
            ...params,
            status: ReservationStatus.pending,
            createdAt: new Date(),
            updatedAt: new Date(),
        });
    }
}