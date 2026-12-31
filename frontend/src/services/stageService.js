
import apiFetch from './api';

const API_URL = '/stages';

// Récupérer toutes les offres
export async function getStages() {
  const response = await apiFetch(API_URL);

  if (!response.ok) {
    throw new Error("Erreur lors du chargement des offres");
  }

  return response.json();
}

// Récupérer une offre par son ID
export async function getStageById(id) {
  const response = await apiFetch(`${API_URL}/${id}`);

  if (response.status === 404) {
    throw new Error("Stage introuvable");
  }

  if (!response.ok) {
    throw new Error("Erreur lors du chargement du stage");
  }

  return response.json();
}

// Supprimer un stage
export async function deleteStage(id) {
  const response = await apiFetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (response.status === 404) {
    throw new Error("Stage introuvable");
  }

  if (!response.ok) {
    throw new Error("Erreur lors de la suppression");
  }

  return response.json();
}

// Ajouter un stage
export async function createStage(data) {
  const response = await apiFetch(API_URL, {
    method: "POST",
    body: JSON.stringify(data),
  });

  if (!response.ok) {
    throw new Error("Erreur lors de l'ajout");
  }

  return response.json();
}

// Modifier un stage
export async function updateStage(id, data) {
  const response = await apiFetch(`${API_URL}/${id}`, {
    method: "PATCH",
    body: JSON.stringify(data),
  });

  if (response.status === 404) {
    throw new Error("Stage introuvable");
  }

  if (!response.ok) {
    throw new Error("Erreur lors de la modification");
  }

  return response.json();
}
