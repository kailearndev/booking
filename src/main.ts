import { NestFactory } from '@nestjs/core';
import { AppModule } from './app.module';
import { ConfigService } from '@nestjs/config';
import { ValidationPipe } from '@nestjs/common';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  app.useGlobalPipes(new ValidationPipe({

    transform: true, // Tự động chuyển DTO về đúng class và ép kiểu
    whitelist: true, // Loại bỏ các field thừa không có trong DTO
    forbidNonWhitelisted: true,
  }));


  // 1. Lấy instance của ConfigService đã được khởi tạo trong AppModule
  const configService = app.get(ConfigService);

  // 2. Đọc biến PORT từ file .env, ép kiểu sang số. Nếu không có thì fallback về 3000
  const port = configService.get<number>('PORT') || 3000;

  console.log(`Server đang chạy tại port: ${port}`);

  // 3. Truyền port vào hàm listen
  await app.listen(port);
}
bootstrap();