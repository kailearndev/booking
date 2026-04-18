import { IsNotEmpty, IsString, IsPhoneNumber, IsOptional, IsEmail, IsUUID } from 'class-validator';

export class CreateCustomerDto {
    @IsNotEmpty()
    @IsUUID()
    businessId: string;

    @IsNotEmpty({ message: 'Tên khách hàng không được để trống' })
    @IsString()
    fullName: string;

    @IsNotEmpty({ message: 'Số điện thoại không được để trống' })
    @IsString()
    // Nếu muốn check định dạng VN thì dùng: @IsPhoneNumber('VN')
    phone: string;

    @IsNotEmpty({ message: 'Email không được để trống' })
    @IsEmail({}, { message: 'Email không đúng định dạng' })
    email?: string;
}