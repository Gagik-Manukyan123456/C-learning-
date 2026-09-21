import { Global, Module } from '@nestjs/common';
import { PrismaService } from './prisma.service';

@Global() // Inject PrismaService everywhere without re-importing
@Module({
  providers: [PrismaService],
  exports: [PrismaService],
})
export class PrismaModule {}
