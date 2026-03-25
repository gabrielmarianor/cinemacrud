import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../prisma.service';
import { CreateAddressDto } from './dto/create-address.dto';
import { UpdateAddressDto } from './dto/update-address.dto';

@Injectable()
export class AddressService {
  constructor(private prisma: PrismaService) {}

  async create(createAddressDto: CreateAddressDto) {
    const userExists = await this.prisma.user.findUnique({ where: { id: createAddressDto.userId } });
    if (!userExists) {
      throw new BadRequestException('Usuário não encontrado.');
    }

    const addressExists = await this.prisma.address.findUnique({ where: { userId: createAddressDto.userId } });
    if (addressExists) {
      throw new BadRequestException('Usuário já possui um endereço cadastrado.');
    }

    return this.prisma.address.create({
      data: createAddressDto,
    });
  }

  async findAll() {
    return this.prisma.address.findMany();
  }

  async findOne(id: string) {
    const address = await this.prisma.address.findUnique({ where: { id } });
    if (!address) throw new NotFoundException('Endereço não encontrado');
    return address;
  }

  async update(id: string, updateAddressDto: UpdateAddressDto) {
    return this.prisma.address.update({
      where: { id },
      data: updateAddressDto,
    });
  }

  async remove(id: string) {
    return this.prisma.address.delete({ where: { id } });
  }
}
