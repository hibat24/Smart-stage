
import apiFetch from './api';

const API_URL = '/candidatures';

// Ajouter une candidature
export async function createCandidature({ stageId, message }) {
  const response = await apiFetch(API_URL, {
    method: 'POST',
    body: JSON.stringify({ stageId, message }),
  });

  if (response.status === 409) {
    throw new Error('Vous avez déjà postulé à cette offre');
  }

  if (response.status === 404) {
    throw new Error('Offre ou étudiant introuvable');
  }

  if (response.status === 403) {
    throw new Error('Accès réservé aux étudiants');
  }

  if (!response.ok) {
    throw new Error("Erreur lors de l'envoi de la candidature");
  }

  return response.json();
}

// Récupérer les candidatures, avec un filtre facultatif par offre
export async function getCandidatures(stageId) {
  const url = stageId
    ? `${API_URL}?stageId=${stageId}`
    : API_URL;

  const response = await apiFetch(url);

  if (response.status === 403) {
    throw new Error('Accès réservé aux administrateurs');
  }

  if (!response.ok) {
    throw new Error('Erreur lors du chargement des candidatures');
  }

  return response.json();
}
