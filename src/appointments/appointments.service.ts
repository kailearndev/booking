import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAppointmentDto } from './dto/create-appointment.dto';
import { UpdateAppointmentDto } from './dto/update-appointment.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Appointment } from './entities/appointment.entity';
import { LessThan, MoreThan, Not, Repository } from 'typeorm';
import { Service } from '@/services/entities/service.entity';
import { AppointmentStatus } from './types/appointment-status.enum';
import { ServicesService } from '@/services/services.service';

@Injectable()
export class AppointmentsService {
  constructor(
    @InjectRepository(Appointment)
    private readonly appointmentRepository: Repository<Appointment>,
    private readonly service: ServicesService,

  ) { }
  async create(createAppointmentDto: CreateAppointmentDto) {
    const service = await this.service.findOne(createAppointmentDto.serviceId);
    if (!service) {
      throw new BadRequestException('Dịch vụ không tồn tại');
    }
    const timeStart = new Date(createAppointmentDto.startAt);
    const timeEnd = new Date(timeStart.getTime() + service.data.durationMinutes * 60000);
    const isOverlapping = await this.checkOverlap(createAppointmentDto.staffId, createAppointmentDto.startAt, timeEnd);
    if (isOverlapping) {
      throw new BadRequestException('Nhân viên đã có lịch hẹn trong khoảng thời gian này');
    }
    /// Kiểm tra trùng lịch hẹn cho cùng một nhân viên

    const appointment = this.appointmentRepository.create({
      ...createAppointmentDto,
      endAt: timeEnd,
      totalPrice: service.data.price, // Lưu giá tại thời điểm đặt
      status: AppointmentStatus.PENDING,
    });

    await this.appointmentRepository.save(appointment);
    return {
      status: 201,
      message: 'Tạo lịch hẹn thành công',
      data: appointment,
    }
  }

  async findAll() {
    const appointments = await this.appointmentRepository.find({ relations: ['business', 'customer', 'staff', 'service'] });
    return {
      status: 200,
      message: 'Lấy danh sách lịch hẹn thành công',
      data: appointments,
    };
  }

  async findOne(id: string) {
    const appointment = await this.appointmentRepository.findOne({
      where: { id },
      relations: ['business', 'customer', 'staff', 'service'],
    });
    if (!appointment) {
      throw new BadRequestException('Lịch hẹn không tồn tại');
    }
    return {
      status: 200,
      message: 'Lấy thông tin lịch hẹn thành công',
      data: appointment,
    };
  }

  async update(id: string, updateAppointmentDto: UpdateAppointmentDto) {
    const appointment = await this.appointmentRepository.findOne({ where: { id } });
    if (!appointment) {
      throw new BadRequestException('Lịch hẹn không tồn tại');
    }
    Object.assign(appointment, updateAppointmentDto);
    await this.appointmentRepository.save(appointment);
    return {
      status: 200,
      message: 'Cập nhật lịch hẹn thành công',
      data: appointment,
    };
  }

  async remove(id: string) {
    const appointment = await this.appointmentRepository.findOne({ where: { id } });
    if (!appointment) {
      throw new BadRequestException('Lịch hẹn không tồn tại');
    }
    await this.appointmentRepository.softDelete(appointment);
    return {
      status: 200,
      message: 'Xóa lịch hẹn thành công',
      data: appointment,
    };
  }
  private async checkOverlap(staffId: string, startAt: Date, endAt: Date): Promise<boolean> {
    const overlap = await this.appointmentRepository.findOne({
      where: {
        staffId: staffId,
        status: Not(AppointmentStatus.CANCELLED), // Chỉ check những lịch chưa bị hủy
        startAt: LessThan(endAt),  // S2 < E1
        endAt: MoreThan(startAt),  // E2 > S1
      },
    });

    return !!overlap; // Trả về true nếu tìm thấy lịch trùng
  }

  async findAppointmentsByEmailOrPhone(email: string, phone: string) {
    if (!email && !phone) {
      throw new BadRequestException('Vui lòng cung cấp email hoặc số điện thoại');
    }

    // Dùng toán tử OR của TypeORM bằng cách truyền một mảng các điều kiện
    const appointments = await this.appointmentRepository.find({
      where: [
        ...(email ? [{ customer: { email } }] : []),
        ...(phone ? [{ customer: { phone } }] : [])
      ],
      relations: { customer: true },
      select: {
        id: true, status: true, source: true, startAt: true,
        endAt: true, totalPrice: true, createdAt: true,
        customer: { id: true, fullName: true, phone: true, email: true },
      },
    });

    return {
      message: 'Lấy danh sách lịch hẹn thành công',
      data: appointments,
    };
  }
}
