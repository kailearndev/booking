import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateServiceDto } from './dto/create-service.dto';
import { UpdateServiceDto } from './dto/update-service.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Service } from './entities/service.entity';
import { BusinessesService } from '@/businesses/businesses.service';
import { Repository } from 'typeorm';

@Injectable()
export class ServicesService {
  constructor(
    @InjectRepository(Service)
    private readonly serviceRepository: Repository<Service>,
    private readonly businessService: BusinessesService,


  ) { }
  async create(createServiceDto: CreateServiceDto) {
    const checkBusiness = await this.businessService.findIdOrEmail(createServiceDto.businessId);
    if (!checkBusiness) {
      throw new BadRequestException('Không tìm thấy doanh nghiệp với ID đã cung cấp');
    }
    const newService = this.serviceRepository.create(createServiceDto);
    await this.serviceRepository.save(newService);
    return {
      status: 201,
      message: 'Tạo dịch vụ thành công',

    };
  }

  async findAll() {
    const services = await this.serviceRepository.find({
      relations: ['business'],
      select: {
        id: true,
        name: true,
        price: true,
        durationMinutes: true,
        business: {
          id: true,
          name: true,
        },
      },
    });
    return {
      data: services,
      status: 200,
      message: 'Lấy danh sách dịch vụ thành công',
    };
  }

  async findOne(id: string) {
    const service = await this.serviceRepository.findOne({
      where: { id },
      relations: ['business'],
    });
    if (!service) {
      throw new BadRequestException('Dịch vụ không tồn tại');
    }
    return {
      data: service,
      status: 200,
      message: 'Lấy thông tin dịch vụ thành công',
    };
  }

  async update(id: string, updateServiceDto: UpdateServiceDto) {
    const service = await this.serviceRepository.preload({
      id: id,
      ...updateServiceDto,
    });
    if (!service) {
      throw new BadRequestException('Dịch vụ không tồn tại');
    }
    await this.serviceRepository.save(service);
    return {
      data: service,
      status: 200,
      message: 'Cập nhật dịch vụ thành công',
    };
  }

  async remove(id: string) {
    const service = await this.serviceRepository.findOne({ where: { id } });
    if (!service) {
      throw new BadRequestException('Dịch vụ không tồn tại');
    }
    await this.serviceRepository.softDelete(service);
    return {
      status: 200,
      message: 'Xóa dịch vụ thành công',
    };
  }
}
