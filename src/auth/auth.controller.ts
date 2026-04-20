import { Body, Controller, Post, HttpCode, HttpStatus, Patch } from '@nestjs/common';
import { AuthService } from './auth.service';
import { LoginDto } from './dto/login.dto';

@Controller('auth')
export class AuthController {
    constructor(private authService: AuthService) { }

    @HttpCode(HttpStatus.OK)
    @Post('login')
    async login(@Body() loginDto: LoginDto) {
        // Frontend cần gửi: { "email": "user@example.com", "password": "yourpassword" }
        return this.authService.login(loginDto);
    }
    @Patch('change-password')
    async changePassword(@Body() changePasswordDto: { email: string; newPassword: string }) {
        return this.authService.updatePassword(changePasswordDto.email, changePasswordDto.newPassword);
    }
}