import { Controller, Get } from '@nestjs/common';
import { AppService } from './app.service';
import { PrismaService } from './prisma.service';

@Controller('filmes')
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly prisma: PrismaService,
  ) { }

  @Get()
  async getFilmes() {
    try {
      // Caso não exista o modelo 'movie', esta linha pode dar erro no TS
      // Por enquanto vamos tentar conectar e listar se existir
      return await (this.prisma as any).movie?.findMany() || { status: 'Database connected, but no movies model found yet.' };
    } catch (e) {
      return { error: 'Failed to fetch movies from DB.' };
    }
  }
}
