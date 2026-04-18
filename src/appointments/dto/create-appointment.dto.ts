import {
    IsNotEmpty,
    IsUUID,
    IsEnum,
    IsDate,
    IsOptional,
    IsString,
    MinDate
} from 'class-validator';
import { Type } from 'class-transformer';
import { AppointmentSource } from '../types/appointment-source.enum';

export class CreateAppointmentDto {

    @IsNotEmpty()
    @IsUUID()
    businessId: string;

    @IsNotEmpty()
    @IsUUID()
    customerId: string;

    @IsNotEmpty()
    @IsUUID()
    staffId: string;

    @IsNotEmpty()
    @IsUUID()
    serviceId: string;

    @IsNotEmpty({ message: 'Thời gian bắt đầu không được để trống' })
    @Type(() => Date) // Quan trọng: Chuyển chuỗi ISO string từ client thành đối tượng Date
    @IsDate()
    @MinDate(new Date(), { message: 'Không được đặt lịch trong quá khứ' })
    startAt: Date;

    @IsOptional()
    @IsEnum(AppointmentSource)
    source?: AppointmentSource;

    @IsOptional()
    @IsString()
    note?: string;
}
