import { Module } from '@nestjs/common';
import { ServicesService } from './services.service';
import { ServicesController } from './services.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Service } from './entities/service.entity';
import { BusinessesModule } from '@/businesses/businesses.module';

@Module({
  controllers: [ServicesController],
  providers: [ServicesService],
  exports: [ServicesService],
  imports: [TypeOrmModule.forFeature([Service]), BusinessesModule], // Thêm các entity của Service vào đây nếu có
})
export class ServicesModule { }
