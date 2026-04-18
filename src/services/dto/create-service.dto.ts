import { IsNotEmpty, IsString, IsNumber, Min, IsUUID, Max } from 'class-validator';
import { Type } from 'class-transformer';

export class CreateServiceDto {
    @IsNotEmpty()
    @IsUUID()
    businessId: string;

    @IsNotEmpty({ message: "Tên dịch vụ không được để trống" })
    @IsString()
    name: string;

    @IsNotEmpty({ message: "Giá không được để trống" })
    @Type(() => Number)
    @IsNumber()
    @Min(0)
    price: number;

    @IsNotEmpty({ message: "Thời gian thực hiện không được để trống" })
    @IsNumber()
    @Min(1) // Tối thiểu 1 phút
    @Max(1440) // Tối đa 1 ngày
    durationMinutes: number;
}