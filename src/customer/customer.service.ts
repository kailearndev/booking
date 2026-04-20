import { Injectable } from '@nestjs/common';
import { CreateCustomerDto } from './dto/create-customer.dto';
import { UpdateCustomerDto } from './dto/update-customer.dto';
import { Customer } from './entities/customer.entity';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';

@Injectable()
export class CustomerService {

  constructor(@InjectRepository(Customer)
  private readonly customerRepo: Repository<Customer>) { }

  async create(createCustomerDto: CreateCustomerDto) {
    const checkCustomer = await this.findByEmailOrId(createCustomerDto.businessId, createCustomerDto.email);
    if (checkCustomer) {
      throw new Error('Khách hàng đã tồn tại với email hoặc id này');
    }
    const customer = this.customerRepo.create(createCustomerDto);
    await this.customerRepo.save(customer);
    return {
      status: 201,
      message: 'Tạo khách hàng thành công',

    }
  }

  async findAll() {
    const customers = await this.customerRepo.find({
      relations: ['business', 'appointments'],
      select: {
        id: true,
        fullName: true,
        phone: true,
        email: true,
        business: {
          id: true,
          name: true,
          email: true,
          phone: true,

        },
        appointments: { id: true, status: true },
      }
    });
    return {
      status: 200,
      message: 'Lấy danh sách khách hàng thành công',
      data: customers,
    };
  }

  async findOne(id: string) {
    const customer = await this.customerRepo.findOne({
      where: { id },
      relations: ['business', 'appointments']
    });
    return {
      status: 200,
      message: 'Lấy thông tin khách hàng thành công',
      data: customer,
    };
  }

  async update(id: string, updateCustomerDto: UpdateCustomerDto) {
    const customer = await this.customerRepo.findOne({ where: { id } });
    if (!customer) {
      throw new Error('Khách hàng không tồn tại');
    }
    Object.assign(customer, updateCustomerDto);
    await this.customerRepo.save(customer);
    return {
      status: 200,
      message: 'Cập nhật khách hàng thành công',
      data: customer,
    };
  }

  async remove(id: string) {
    const customer = await this.customerRepo.findOne({ where: { id } });
    if (!customer) {
      throw new Error('Khách hàng không tồn tại');
    }
    await this.customerRepo.softDelete(customer);
    return {
      status: 200,
      message: 'Xóa khách hàng thành công',
    };
  }
  private async findByEmailOrId(id: string, email?: string) {
    const customer = await this.customerRepo.findOne({
      where: [
        { id: id },
        { email: email },
      ]
    });
    return customer;
  }


}
