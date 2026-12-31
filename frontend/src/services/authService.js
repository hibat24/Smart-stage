
import apiFetch from './api';

const API_URL = 'http://localhost:3000';

// Inscription
export async function register(data) {
  const response = await fetch(`${API_URL}/auth/register`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || "Erreur lors de l'inscription"
    );
  }

  return result;
}

// Connexion
export async function login(data) {
  const response = await fetch(`${API_URL}/auth/login`, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify(data),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || 'Email ou mot de passe incorrect'
    );
  }

  return result;
}

// Récupérer le profil de l'utilisateur connecté
export async function getProfile() {
  const response = await apiFetch('/auth/me');

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || 'Erreur lors du chargement du profil'
    );
  }

  return result;
}

// Modifier les compétences
export async function updateSkills(skills) {
  const response = await apiFetch('/auth/me', {
    method: 'PATCH',
    body: JSON.stringify({ skills }),
  });

  const result = await response.json();

  if (!response.ok) {
    throw new Error(
      result.message || 'Erreur lors de la modification des compétences'
    );
  }

  return result;
}
