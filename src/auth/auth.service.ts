// auth.service.ts
import { BadRequestException, Injectable, UnauthorizedException } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { BusinessesService } from '../businesses/businesses.service';
import * as bcrypt from 'bcrypt';
import { LoginDto } from './dto/login.dto';

@Injectable()
export class AuthService {
    constructor(
        private businessesService: BusinessesService,
        private jwtService: JwtService, // Service này lấy cấu hình từ AppModule
    ) { }

    async login(body: LoginDto) {
        const { email, password } = body;
        // 1. Kiểm tra Business
        if (!email || !password) {
            throw new BadRequestException('Email và mật khẩu là bắt buộc');
        }
        const business = await this.businessesService.findByEmail(email);
        if (!business) {
            throw new BadRequestException('Email không tồn tại');
        }

        // 2. So sánh mật khẩu
        const isMatch = await bcrypt.compare(password, business.data.password);
        if (!isMatch) {
            throw new BadRequestException('Mật khẩu không đúng');
        }

        // 3. Chuẩn bị dữ liệu để đưa vào Token (Payload)
        const payload = {
            sub: business.data?.id,      // ID của Business
            phone: business.data?.phone  // Thông tin bổ sung
        };

        // 4. GEN TOKEN Ở ĐÂY:
        // signAsync sẽ tạo ra chuỗi string dài loằng ngoằng chính là JWT
        const token = await this.jwtService.signAsync(payload);

        // 5. Trả về cho Frontend
        return {
            access_token: token, // Đây là chuỗi token dùng để quản lý lịch hẹn
            business_name: business.data?.name
        };
    }
    async validateToken(token: string) {
        try {
            const decoded = await this.jwtService.verifyAsync(token);
            return decoded; // Trả về payload đã giải mã nếu token hợp lệ
        } catch (error) {
            throw new UnauthorizedException('Token không hợp lệ');
        }
    }
    async updatePassword(email: string, newPassword: string) {
        const saltOrRounds = 10;
        const business = await this.businessesService.findByEmail(email);
        if (!business) {
            throw new BadRequestException('Email không tồn tại');
        }
        console.log(business);

        const hashedPassword = await bcrypt.hash(newPassword, saltOrRounds);
        await this.businessesService.update(business.data.id, {
            password: hashedPassword
        });

        return { message: 'Mật khẩu đã được cập nhật thành công' };
    }
}