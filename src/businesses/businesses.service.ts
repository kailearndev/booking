import { BadRequestException, Injectable, NotFoundException } from '@nestjs/common';
import { CreateBusinessDto } from './dto/create-business.dto';
import { UpdateBusinessDto } from './dto/update-business.dto';
import { InjectRepository } from '@nestjs/typeorm';
import { Business } from './entities/business.entity';
import { Not, Repository } from 'typeorm';
import { isUUID } from 'class-validator';
import * as bcrypt from 'bcrypt';
@Injectable()
export class BusinessesService {
  constructor(
    @InjectRepository(Business) private businessRepository: Repository<Business>,
  ) { }


  async create(createBusinessDto: CreateBusinessDto) {
    if (!createBusinessDto) {
      throw new BadRequestException('Vui lòng cung cấp thông tin doanh nghiệp');
    }
    const checkBusiness = await this.businessRepository.findOne({
      where: [
        { email: createBusinessDto.email },
      ],
    });
    if (checkBusiness) {
      throw new BadRequestException('Doanh nghiệp đã tồn tại với email này');
    }
    const saltOrRounds = 10;
    const hashedPassword = await bcrypt.hash(createBusinessDto.password, saltOrRounds);

    const business = this.businessRepository.create({
      ...createBusinessDto,
      password: hashedPassword
    });
    await this.businessRepository.save(business);
    return {
      message: 'Tạo doanh nghiệp thành công',
      status: 201,
    }
  }

  async findAll() {
    const businesses = await this.businessRepository.find({
      relations: ['staff', 'services', 'appointments'],

    });
    return {
      message: 'Lấy danh sách doanh nghiệp thành công',
      status: 200,
      data: businesses
    };
  }

  async findIdOrEmail(id: string, email?: string) {
    const checkIsEmail = await this.findByEmailOrId(id, email);
    if (!checkIsEmail) {
      throw new BadRequestException('Không tìm thấy doanh nghiệp với id hoặc email này');
    }
    const business = await this.businessRepository.findOne({
      where: [
        { id: id },
        { email: id },
      ]
    });
    return {
      message: 'Lấy doanh nghiệp thành công',
      status: 200,
      data: business
    };
  }

  async update(id: string, updateBusinessDto: UpdateBusinessDto) {
    // 1. Kiểm tra xem ID có đúng định dạng UUID không (tránh lỗi Postgres mà mình đã bàn)
    // (Nếu bạn đã dùng ValidationPipe ở Controller thì bỏ qua bước này)

    // 2. Preload: Tìm và gán dữ liệu mới vào object
    const business = await this.businessRepository.preload({
      id: id,
      ...updateBusinessDto,
    });

    if (!business) {
      throw new NotFoundException(`Không tìm thấy doanh nghiệp với ID: ${id}`);
    }

    // 3. (Tùy chọn) Kiểm tra nếu email bị thay đổi thì có trùng với ai khác không
    if (updateBusinessDto.email) {
      const existing = await this.businessRepository.findOne({
        where: { email: updateBusinessDto.email, id: Not(id) } // Không tính chính nó
      });
      if (existing) throw new BadRequestException('Email này đã được sử dụng bởi doanh nghiệp khác');
    }

    // 4. Lưu lại
    await this.businessRepository.save(business);

    return {
      statusCode: 200,
      message: 'Cập nhật doanh nghiệp thành công',

    };
  }

  async remove(id: string) {
    const checkBusiness = await this.findByEmailOrId(id);
    if (!checkBusiness) {
      throw new BadRequestException('Không tìm thấy doanh nghiệp với id hoặc email này');
    }
    await this.businessRepository.softDelete(checkBusiness.id);
    return {
      message: `Xóa doanh nghiệp thành công với id hoặc email: ${id}`,
      status: 200,
    }
  }

  async findByEmail(email: string) {
    if (!email) {
      throw new BadRequestException('Vui lòng cung cấp email');
    }
    const business = await this.businessRepository.findOne({
      where: { email: email }
    });
    if (!business) {
      throw new NotFoundException('Không tìm thấy doanh nghiệp với email này');
    }
    return {
      message: 'Lấy doanh nghiệp thành công',
      status: 200,
      data: business
    }
  }

  private async findByEmailOrId(id: string, email?: string) {
    if (!id && !email) {
      throw new BadRequestException('Vui lòng cung cấp id hoặc email');
    }
    if (id && !isUUID(id)) {
      throw new BadRequestException('Id phải là một UUID hợp lệ');
    }
    return this.businessRepository.findOne({
      where: [
        { id: id },
        { email: email },
      ]
    });
  }
}

