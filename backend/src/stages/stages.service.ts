import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service';

@Injectable()
export class StagesService {
  constructor(private prisma: PrismaService) {}

  // 1. Toutes les offres
  findAll() {
    return this.prisma.stage.findMany();
  }

  // 2. Une offre par id (404 si elle n'existe pas)
  async findOne(id: number) {
    const stage = await this.prisma.stage.findUnique({ where: { id } });
    if (!stage) {
      throw new NotFoundException(`Stage ${id} introuvable`);
    }
    return stage;
  }

  // 3. Offres d'une ville
  findByVille(ville: string) {
    return this.prisma.stage.findMany({ where: { ville } });
  }

  // 4. Ajouter une offre
  create(data: any) {
    return this.prisma.stage.create({ data });
  }

  // 5. Modifier une offre
  async update(id: number, data: any) {
    await this.findOne(id);
    return this.prisma.stage.update({ where: { id }, data });
  }

  // 6. Supprimer une offre
  async remove(id: number) {
    await this.findOne(id);
    return this.prisma.stage.delete({ where: { id } });
  }
}