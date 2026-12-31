
import {
  BadRequestException,
  ConflictException,
  Injectable,
  NotFoundException,
  UnauthorizedException,
} from '@nestjs/common';

import { JwtService } from '@nestjs/jwt';
import { Prisma, Role } from '@prisma/client';
import { PrismaService } from '../prisma/prisma.service';
import * as bcrypt from 'bcryptjs';

@Injectable()
export class AuthService {
  constructor(
    private readonly prisma: PrismaService,
    private readonly jwtService: JwtService,
  ) {}

  // INSCRIPTION
  async register(
    nom: string,
    email: string,
    password: string,
    skills?: string,
  ) {
    if (!nom?.trim() || !email?.trim() || !password) {
      throw new BadRequestException(
        'Le nom, email et mot de passe sont obligatoires',
      );
    }

    if (password.length < 6) {
      throw new BadRequestException(
        'Le mot de passe doit contenir au moins 6 caractères',
      );
    }

    if (skills !== undefined && typeof skills !== 'string') {
      throw new BadRequestException('Les compétences doivent être du texte');
    }

    const emailNormalise = email.trim().toLowerCase();

    const hashedPassword = await bcrypt.hash(password, 10);

    try {
      const user = await this.prisma.user.create({
        data: {
          nom: nom.trim(),
          email: emailNormalise,
          password: hashedPassword,
          skills: skills ?? '',
          role: Role.ETUDIANT,
        },
        select: {
          id: true,
          nom: true,
          email: true,
          role: true,
          skills: true,
        },
      });

      return {
        message: 'Inscription réussie',
        user,
      };
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2002'
      ) {
        throw new ConflictException('Cet email est déjà utilisé');
      }

      throw error;
    }
  }

  // CONNEXION
  async login(email: string, password: string) {
    if (!email || !password) {
      throw new BadRequestException('Email et mot de passe obligatoires');
    }

    const user = await this.prisma.user.findUnique({
      where: {
        email: email.trim().toLowerCase(),
      },
    });

    if (!user || !(await bcrypt.compare(password, user.password))) {
      throw new UnauthorizedException(
        'Email ou mot de passe incorrect',
      );
    }

    const payload = {
      sub: user.id,
      email: user.email,
      role: user.role,
    };

    const access_token = await this.jwtService.signAsync(payload);

    return {
      access_token,
      user: {
        id: user.id,
        nom: user.nom,
        email: user.email,
        role: user.role,
        skills: user.skills,
      },
    };
  }

  // RÉCUPÉRER LE PROFIL
  async getProfile(userId: number) {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      select: {
        id: true,
        nom: true,
        email: true,
        role: true,
        skills: true,
      },
    });

    if (!user) {
      throw new NotFoundException('Utilisateur introuvable');
    }

    return user;
  }

  // MODIFIER LES COMPÉTENCES
  async updateSkills(userId: number, skills: string) {
    if (typeof skills !== 'string') {
      throw new BadRequestException(
        'Le champ skills doit être une chaîne de caractères',
      );
    }

    if (skills.length > 500) {
      throw new BadRequestException(
        'Les compétences ne doivent pas dépasser 500 caractères',
      );
    }

    try {
      return await this.prisma.user.update({
        where: { id: userId },
        data: { skills },
        select: {
          id: true,
          nom: true,
          email: true,
          role: true,
          skills: true,
        },
      });
    } catch (error) {
      if (
        error instanceof Prisma.PrismaClientKnownRequestError &&
        error.code === 'P2025'
      ) {
        throw new NotFoundException('Utilisateur introuvable');
      }

      throw error;
    }
  }
}
