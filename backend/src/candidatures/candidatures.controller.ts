
import {
  Controller,
  Get,
  Post,
  Body,
  ParseIntPipe,
  Query,
  Req,
  UseGuards,
} from '@nestjs/common';

import { CandidaturesService } from './candidatures.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';

@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('candidatures')
export class CandidaturesController {
  constructor(
    private readonly candidaturesService: CandidaturesService,
  ) {}

  // ÉTUDIANT uniquement
  @Post()
  @Roles('ETUDIANT')
  create(
    @Req() req: any,
    @Body('stageId', ParseIntPipe) stageId: number,
    @Body('message') message?: string,
  ) {
    return this.candidaturesService.create(
      req.user.sub,
      stageId,
      message,
    );
  }

  // ADMIN uniquement
  @Get()
  @Roles('ADMIN')
  findAll(
    @Query('stageId', new ParseIntPipe({ optional: true }))
    stageId?: number,
  ) {
    return this.candidaturesService.findAll(stageId);
  }
}
