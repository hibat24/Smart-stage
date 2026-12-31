
import {
  Body,
  Controller,
  Delete,
  Get,
  Param,
  ParseIntPipe,
  Patch,
  Post,
  UseGuards,
} from '@nestjs/common';

import { StagesService } from './stages.service';

import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { CreateStageDto, UpdateStageDto } from './stage.dto';
@UseGuards(JwtAuthGuard, RolesGuard)
@Controller('stages')
export class StagesController {
  constructor(private readonly stagesService: StagesService) {}

  // Tous les utilisateurs connectés
  @Get()
  findAll() {
    return this.stagesService.findAll();
  }

  @Get('ville/:ville')
  findByVille(@Param('ville') ville: string) {
    return this.stagesService.findByVille(ville);
  }

  @Get(':id')
  findOne(@Param('id', ParseIntPipe) id: number) {
    return this.stagesService.findOne(id);
  }

  // ADMIN uniquement
  @Post()
  @Roles('ADMIN')
  create(@Body() data: CreateStageDto) {
    return this.stagesService.create(data);
  }

  @Patch(':id')
  @Roles('ADMIN')
  update(
    @Param('id', ParseIntPipe) id: number,
    @Body() data: UpdateStageDto,
  ) {
    return this.stagesService.update(id, data);
  }

  @Delete(':id')
  @Roles('ADMIN')
  remove(@Param('id', ParseIntPipe) id: number) {
    return this.stagesService.remove(id);
  }
}
