import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class CreateProfileDto {
  @ApiProperty({ description: 'Nome do perfil', example: 'ADMIN' })
  @IsNotEmpty()
  @IsString()
  name: string;
}
