
import { Injectable } from '@nestjs/common';

@Injectable()
export class MatchingService {

  // Normaliser les compétences
  private normaliser(texte: string): string[] {
    if (!texte || !texte.trim()) {
      return [];
    }

    const liste = texte
      .split(',')
      .map((competence) => competence.trim().toLowerCase())
      .filter((competence) => competence !== '');

    // Éliminer les doublons
    return [...new Set(liste)];
  }

  // Calculer le score de compatibilité
  calculer(skillsEtudiant: string, competencesOffre: string) {

    const requises = this.normaliser(competencesOffre);
    const possedees = this.normaliser(skillsEtudiant);

    // Si aucune compétence n'est demandée
    if (requises.length === 0) {
      return {
        score: 0,
        communes: [],
        manquantes: [],
      };
    }

    // Compétences communes
    const communes = requises.filter((competence) =>
      possedees.includes(competence),
    );

    // Compétences manquantes
    const manquantes = requises.filter((competence) =>
      !possedees.includes(competence),
    );

    // Calcul du score
    const score = Math.round(
      (communes.length / requises.length) * 100,
    );

    return {
      score,
      communes,
      manquantes,
    };
  }
}
