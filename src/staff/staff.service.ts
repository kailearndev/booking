import { BadGatewayException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateStaffDto } from './dto/create-staff.dto';
import { UpdateStaffDto } from './dto/update-staff.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Staff } from './entities/staff.entity';
import { Repository } from 'typeorm';
import { BusinessesService } from '@/businesses/businesses.service';
import { stat } from 'fs';

@Injectable()
export class StaffService {
  constructor(

    @InjectRepository(Staff)
    private readonly staffRepository: Repository<Staff>,

    // Inject Service thay vì Repository
    private readonly businessService: BusinessesService,
  ) {

  }
  async create(createStaffDto: CreateStaffDto) {
    const checkBusiness = await this.businessService.findIdOrEmail(createStaffDto.businessId);
    if (!checkBusiness) {
      throw new BadGatewayException('Doanh nghiệp không tồn tại');
    }
    const newStaff = this.staffRepository.create(createStaffDto);
    await this.staffRepository.save(newStaff);
    return {
      message: 'Tạo nhân viên thành công',
      statusCode: 201,
    };
  }

  async findAll() {

    const staff = await this.staffRepository.find({
      relations: ['business'],
      select: {
        id: true,
        name: true,
        phone: true,
        email: true,

        business: {
          id: true,
          name: true, // Chỉ lấy id và name của business, bỏ qua các trường text nặng như address
        },
      },

    });
    return {
      message: 'Lấy danh sách nhân viên thành công',
      data: staff,
      statusCode: 200,
    };
  }

  async findOne(id: string) {
    const staff = await this.staffRepository.findOne({
      where: { id },
      relations: ['business'],
    });
    if (!staff) {
      throw new NotFoundException(`Nhân viên với ID ${id} không tồn tại`);
    }
    return {
      message: 'Lấy thông tin nhân viên thành công',
      data: staff,
      statusCode: 200,
    };
  }

  async update(id: string, updateStaffDto: UpdateStaffDto) {
    // 1. Preload sẽ tìm theo ID, nếu thấy nó sẽ đè dữ liệu từ DTO vào object đó
    const staff = await this.staffRepository.preload({
      id: id,
      ...updateStaffDto,
    });

    // 2. Kiểm tra nếu không tồn tại (Dùng NotFoundException - 404)
    if (!staff) {
      throw new NotFoundException(`Nhân viên với ID ${id} không tồn tại`);
    }

    // 3. Lưu lại (Lệnh save sẽ tự động kích hoạt các Listener/Subscribers nếu có)
    await this.staffRepository.save(staff);

    return {
      statusCode: 200,
      message: 'Cập nhật thông tin nhân viên thành công',

    };
  }

  async remove(id: string) {
    const staff = await this.staffRepository.findOne({ where: { id } });
    if (!staff) {
      throw new NotFoundException(`Nhân viên với ID ${id} không tồn tại`);
    }
    await this.staffRepository.softDelete(staff);
    return {
      message: 'Xóa nhân viên thành công',
      statusCode: 200,
    };
  }
}
