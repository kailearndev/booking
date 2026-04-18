import { Module } from '@nestjs/common';
import { StaffService } from './staff.service';
import { StaffController } from './staff.controller';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Staff } from './entities/staff.entity';
import { BusinessesModule } from '@/businesses/businesses.module';

@Module({
  controllers: [StaffController],
  providers: [StaffService],
  exports: [StaffService],
  imports: [TypeOrmModule.forFeature([Staff]),
    BusinessesModule
  ],
})
export class StaffModule { }
