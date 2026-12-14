
import {
  Injectable,
  OnModuleInit,
  OnModuleDestroy
} from '@nestjs/common'

import { PrismaClient } from '@prisma/client'

@Injectable()
export class PrismaService
  extends PrismaClient
  implements OnModuleInit, OnModuleDestroy {

  // Connexion à la base de données
  async onModuleInit() {
    await this.$connect()
    console.log('Connexion à MySQL réussie !')
  }

  // Déconnexion à la fermeture de l'application
  async onModuleDestroy() {
    await this.$disconnect()
  }
}
