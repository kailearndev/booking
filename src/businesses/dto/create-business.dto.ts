import { IsEmail, IsNotEmpty, IsOptional, IsString } from "class-validator";

export class CreateBusinessDto {
    @IsString()
    @IsNotEmpty({ message: "Tên doanh nghiệp không được để trống" })
    name: string;

    @IsString()
    @IsNotEmpty({ message: "Địa chỉ không được để trống" })
    address: string;

    @IsString()
    @IsNotEmpty({ message: "Số điện thoại không được để trống" })
    phone: string;

    @IsEmail({}, { message: "Email không hợp lệ" })
    @IsNotEmpty({ message: "Email không được để trống" })
    email: string;

    @IsString()
    @IsOptional()
    timezone?: string;

    @IsString()
    @IsNotEmpty({ message: "Mật khẩu không được để trống" })
    password: string;
}
