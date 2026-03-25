import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';
import { UsersModule } from './users/users.module';
import { ProfileModule } from './profile/profile.module';
import { AddressModule } from './address/address.module';

@Module({
  imports: [UsersModule, ProfileModule, AddressModule],
  controllers: [AppController],
  providers: [AppService, PrismaService],
  exports: [PrismaService],
})
export class AppModule { }
