
import { generateUuid } from "../../config/uuid/uudi.plugin";
import { CreateReservationDto } from "../dtos/create-reservation.dto";
import { ReservationEntity } from "../entities/reservation.entity";
import { ReservationRepository } from "../repository/reservation.respository";

export class CreateReservationUseCase {

    constructor(
        public readonly repository: ReservationRepository
    ) {}

    public async reserve(reservationObject: CreateReservationDto): Promise<ReservationEntity> {

        const id = generateUuid()

        const reservation = ReservationEntity.create({
            id,
            professionalId: reservationObject.professionalId,
            officeId: reservationObject.officeId,
            date: reservationObject.date,
            startTime: reservationObject.startTime,
            endTime:reservationObject.endTime,
        })

        await this.repository.save(reservation)

        return reservation
    }

}