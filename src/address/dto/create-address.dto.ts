import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsNumber, IsString, IsUUID } from 'class-validator';

export class CreateAddressDto {
  @ApiProperty({ example: 'Rua das Flores' })
  @IsNotEmpty()
  @IsString()
  street: string;

  @ApiProperty({ example: 123 })
  @IsNotEmpty()
  @IsNumber()
  number: number;

  @ApiProperty({ example: 'São Paulo' })
  @IsNotEmpty()
  @IsString()
  city: string;

  @ApiProperty({ example: 'SP' })
  @IsNotEmpty()
  @IsString()
  state: string;

  @ApiProperty({ example: '01000-000' })
  @IsNotEmpty()
  @IsString()
  zipCode: string;

  @ApiProperty({ example: 'uuid-do-usuario' })
  @IsNotEmpty()
  @IsUUID()
  userId: string;
}
