
import {
  Controller,
  Get,
  Post,
  Body,
  ParseIntPipe,
  Query,
} from '@nestjs/common';

import { CandidaturesService } from './candidatures.service';

@Controller('candidatures')
export class CandidaturesController {

  constructor(
    private readonly candidaturesService: CandidaturesService,
  ) {}

  // POST /candidatures
  @Post()
  create(
    @Body('userId', ParseIntPipe) userId: number,
    @Body('stageId', ParseIntPipe) stageId: number,
    @Body('message') message?: string,
  ) {
    return this.candidaturesService.create(
      userId,
      stageId,
      message,
    );
  }

  // GET /candidatures
  // GET /candidatures?stageId=1
  @Get()
  findAll(
    @Query('stageId', new ParseIntPipe({ optional: true }))
    stageId?: number,
  ) {
    return this.candidaturesService.findAll(stageId);
  }
}
