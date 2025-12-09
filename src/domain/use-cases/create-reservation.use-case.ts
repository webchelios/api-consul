import { generateUuid } from "../../config/uuid/uudi.plugin";
import { ReservationEntity, ReservationStatus } from "../entities/reservation.entity";

export class CreateReservationUseCase {

    constructor(
        public readonly professionalId: string,
        public readonly officeId: string,
        public readonly date: string,
        public readonly startTime: string,
        public readonly endTime: string,
    ) {}

    public async reserve(): Promise<ReservationEntity> {

        const id = generateUuid()
        

        return new ReservationEntity(
            id,
            this.professionalId,
            this.officeId,
            this.date,
            this.startTime,
            this.endTime,
            ReservationStatus.confirmed,
            new Date(),
            new Date(),
        )
    }

}