export enum ReservationStatus {
    pending = "pending",
    confirmed = "confimed",
    cancelled = "cancelled",
}

export class ReservationEntity {
    constructor (
    public readonly id: string,
    public readonly professionalId: string,
    public readonly officeId: string,

    public readonly date: string,
    public readonly startTime: string,
    public readonly endTime: string,
    
    public status: ReservationStatus,

    public createdAt: Date,
    public updatedAt: Date,

    public readonly note?: string,
    public readonly image?: string

    ) {}

}