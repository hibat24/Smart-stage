
const API_URL = 'http://localhost:3000/candidatures'

// Ajouter une candidature
export async function createCandidature({ userId, stageId, message }) {
  const response = await fetch(API_URL, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({ userId, stageId, message }),
  })

  if (response.status === 409) {
    throw new Error('Vous avez déjà postulé à cette offre')
  }

  if (response.status === 404) {
    throw new Error('Offre ou étudiant introuvable')
  }

  if (!response.ok) {
    throw new Error("Erreur lors de l'envoi de la candidature")
  }

  return response.json()
}

// Récupérer les candidatures, avec un filtre facultatif par offre
export async function getCandidatures(stageId) {
  const url = stageId
    ? `${API_URL}?stageId=${stageId}`
    : API_URL

  const response = await fetch(url)

  if (!response.ok) {
    throw new Error('Erreur lors du chargement des candidatures')
  }

  return response.json()
}
