
import { Module } from '@nestjs/common';

import { StagesController } from './stages.controller';
import { StagesService } from './stages.service';
import { PrismaModule } from '../prisma/prisma.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    PrismaModule,
    AuthModule,
  ],
  controllers: [StagesController],
  providers: [StagesService],
})
export class StagesModule {}
