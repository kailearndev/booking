import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateStaffDto {
    @IsString()
    @IsNotEmpty({ message: "ID doanh nghiệp không được để trống" })
    businessId: string;

    @IsString()
    @IsNotEmpty({ message: "Tên nhân viên không được để trống" })
    name: string;

    @IsString()
    @IsNotEmpty({ message: "Số điện thoại không được để trống" })
    phone: string;

    @IsEmail({}, { message: "Email không hợp lệ" })
    @IsNotEmpty({ message: "Email không được để trống" })
    email: string;

    @IsString()
    @IsOptional()
    timezone?: string;
}


//  name: string;

//     @Column({ type: 'varchar', length: 30, nullable: true })
//     phone?: string;

