
import { Module } from '@nestjs/common';

import { CandidaturesService } from './candidatures.service';
import { CandidaturesController } from './candidatures.controller';

import { PrismaModule } from '../prisma/prisma.module';
import { MatchingModule } from '../matching/matching.module';
import { AuthModule } from '../auth/auth.module';

@Module({
  imports: [
    PrismaModule,
    MatchingModule,
    AuthModule,
  ],
  providers: [CandidaturesService],
  controllers: [CandidaturesController],
})
export class CandidaturesModule {}
