import { ReservationEntity } from "../entities/reservation.entity";

export abstract class ReservationRepository {
    abstract getReservationByOfficeAndDate(
        officeId: string,
        date: string
    ): Promise<ReservationEntity[]>

    abstract create(reservation: ReservationEntity): Promise<ReservationEntity>;

    abstract findById(id: string): Promise<ReservationEntity | null>;
    abstract findByProfessional(professionalId: string): Promise<ReservationEntity[]>;
    abstract findByOffice(officeId: string): Promise<ReservationEntity[]>;

    abstract cancel(id: string): Promise<void>;
    abstract confirm(id: string): Promise<void>;
    abstract reschedule(
        id: string,
        newStartTime: Date,
        newEndTime: Date
    ): Promise<ReservationEntity>;

}