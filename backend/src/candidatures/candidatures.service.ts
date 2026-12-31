
import {
  Injectable,
  NotFoundException,
  ConflictException,
} from '@nestjs/common';

import { PrismaService } from '../prisma/prisma.service';
import { Prisma } from '@prisma/client';

import { MatchingService } from '../matching/matching.service';

@Injectable()
export class CandidaturesService {

  constructor(
    private readonly prisma: PrismaService,
    private readonly matching: MatchingService,
  ) {}

  // 1. Ajouter une candidature
  async create(
    userId: number,
    stageId: number,
    message?: string,
  ) {

    // Vérifier si le stage existe
    const stage = await this.prisma.stage.findUnique({
      where: { id: stageId },
    });

    if (!stage) {
      throw new NotFoundException(
        `Stage ${stageId} introuvable`,
      );
    }

    // Vérifier si l'utilisateur existe
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      throw new NotFoundException(
        `Utilisateur ${userId} introuvable`,
      );
    }

    // Créer la candidature
    try {
      return await this.prisma.candidature.create({
        data: {
          userId,
          stageId,
          message,
        },
      });

    } catch (error) {

      // Éviter les candidatures en double
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException(
          'Vous avez déjà postulé à ce stage',
        );
      }

      throw error;
    }
  }

  // 2. Récupérer les candidatures avec leur score de matching
  async findAll(stageId?: number) {

    // Récupérer les candidatures depuis la base de données
    const candidatures = await this.prisma.candidature.findMany({
      where: stageId ? { stageId } : {},

      include: {
        stage: true,

        user: {
          select: {
            id: true,
            nom: true,
            email: true,
            skills: true,
          },
        },
      },
    });

    // Calculer le score pour chaque candidature
    const candidaturesAvecMatching = candidatures.map((c) => {

      const matching = this.matching.calculer(
        c.user.skills || '',
        c.stage.competences || '',
      );

      return {
        ...c,
        matching,
      };
    });

    // Trier par score décroissant
    candidaturesAvecMatching.sort(
      (a, b) => b.matching.score - a.matching.score,
    );

    return candidaturesAvecMatching;
  }
}
