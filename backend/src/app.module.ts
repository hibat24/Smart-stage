
import { Module } from '@nestjs/common';
import { AppController } from './app.controller';
import { AppService } from './app.service';
import { PrismaModule } from './prisma/prisma.module';
import { StagesModule } from './stages/stages.module';
import { CandidaturesModule } from './candidatures/candidatures.module';
import { MatchingModule } from './matching/matching.module';
import { ConfigModule } from '@nestjs/config';
import { AuthModule } from './auth/auth.module';


@Module({
  imports: [
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    StagesModule,
    CandidaturesModule,
    MatchingModule,
    ConfigModule.forRoot({ isGlobal: true }),
    PrismaModule,
    StagesModule,
    CandidaturesModule,
    MatchingModule,
    AuthModule,
  ],
  controllers: [AppController],
  providers: [AppService],
})
export class AppModule {}
