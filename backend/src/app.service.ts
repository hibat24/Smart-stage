
import { Injectable } from '@nestjs/common'
import { PrismaService } from './prisma/prisma.service'

@Injectable()
export class AppService {
  constructor(private prisma: PrismaService) {}

  async getHello() {
    // 1. Récupérer tous les stages
    const tousLesStages = await this.prisma.stage.findMany()

    // 2. Récupérer le stage avec id = 1
    const stageUn = await this.prisma.stage.findUnique({
      where: {
        id: 1
      }
    })

    // 3. Récupérer les stages de Rabat
    const stagesRabat = await this.prisma.stage.findMany({
      where: {
        ville: 'Rabat'
      }
    })

    // Retourner les trois résultats
    return {
      tousLesStages,
      stageUn,
      stagesRabat
    }
  }
}
