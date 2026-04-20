// auth.module.ts
import { Module } from '@nestjs/common';
import { AuthService } from './auth.service';
import { AuthController } from './auth.controller';
import { BusinessesModule } from '../businesses/businesses.module';
import { ConfigModule, ConfigService } from '@nestjs/config';
import { JwtModule } from '@nestjs/jwt';
import { APP_GUARD } from '@nestjs/core';
import { AuthGuard } from './auth.guard';

@Module({
    imports: [BusinessesModule,
        JwtModule.registerAsync({
            global: true, // Quan trọng: Giúp bạn dùng JwtService ở mọi nơi mà không cần import lại
            imports: [ConfigModule],
            useFactory: async (configService: ConfigService) => ({
                secret: configService.get<string>('JWT_SECRET') || 'SUPER_SECRET_KEY',
                signOptions: {
                    expiresIn: '1d', // Token hết hạn sau 1 ngày
                },
            }),
            inject: [ConfigService],
        }),

    ], // Để gọi được BusinessesService
    providers: [AuthService,
        {
            provide: APP_GUARD,
            useClass: AuthGuard,
        },
    ],
    controllers: [AuthController],
    exports: [AuthService],
})
export class AuthModule { }