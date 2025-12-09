import { ReservationDatasource } from "../../domain/datasource/reservation.datasource";
import { ReservationEntity } from "../../domain/entities/reservation.entity";
import fs from 'fs'

export class FsDatasource implements ReservationDatasource {

    public path = 'reservations/'
    

    findById(id: string): Promise<ReservationEntity | null> {
        
        
        if(fs.existsSync(this.path)) {
            file = fs.readFileSync(this.path, {encoding: 'utf-8'})
        }
        ReservationEntity.create(file)
    }
    findByProfessional(professionalId: string): Promise<ReservationEntity[]> {
        throw new Error("Method not implemented.");
    }
    findByOffice(officeId: string): Promise<ReservationEntity[]> {
        throw new Error("Method not implemented.");
    }
    findByOfficeAndDate(officeId: string, date: string): Promise<ReservationEntity[]> {
        throw new Error("Method not implemented.");
    }
    save(reservation: ReservationEntity): Promise<void> {
        throw new Error("Method not implemented.");
    }
    cancel(id: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    confirm(id: string): Promise<void> {
        throw new Error("Method not implemented.");
    }
    reschedule(id: string, newStartTime: Date, newEndTime: Date): Promise<ReservationEntity> {
        throw new Error("Method not implemented.");
    }
    
}