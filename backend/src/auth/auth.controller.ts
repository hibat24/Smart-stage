
import {
  Body,
  Controller,
  Get,
  HttpCode,
  Patch,
  Post,
  Req,
  UseGuards,
} from '@nestjs/common';

import { AuthService } from './auth.service';
import { JwtAuthGuard } from './guards/jwt-auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  // INSCRIPTION
  @Post('register')
  register(
    @Body()
    body: {
      nom: string;
      email: string;
      password: string;
      skills?: string;
    },
  ) {
    return this.authService.register(
      body.nom,
      body.email,
      body.password,
      body.skills,
    );
  }

  // CONNEXION
  @Post('login')
  @HttpCode(200)
  login(
    @Body()
    body: {
      email: string;
      password: string;
    },
  ) {
    return this.authService.login(
      body.email,
      body.password,
    );
  }

  // RÉCUPÉRER LE PROFIL
  @Get('me')
  @UseGuards(JwtAuthGuard)
  getProfile(@Req() req: any) {
    return this.authService.getProfile(req.user.sub);
  }

  // MODIFIER LES COMPÉTENCES
  @Patch('me')
  @UseGuards(JwtAuthGuard)
  updateSkills(
    @Req() req: any,
    @Body() body: { skills: string },
  ) {
    return this.authService.updateSkills(
      req.user.sub,
      body.skills,
    );
  }
}
