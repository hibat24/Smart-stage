import { useState, useEffect } from 'react'

import StageCard from '../components/StageCard'
import MonProfil from '../components/MonProfil'

import { createCandidature } from '../services/candidatureService'

import {
  getStages,
  getStageById
} from '../services/stageService'

function EspaceEtudiant() {

  // 1. Déclaration des états
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [recherche, setRecherche] = useState('')
  const [villeFiltre, setVilleFiltre] = useState('')

  const [selectedStage, setSelectedStage] = useState(null)
  const [loadingDetails, setLoadingDetails] = useState(false)

  // États pour les candidatures
  const [succes, setSucces] = useState(null)
  const [messageCandidature, setMessageCandidature] = useState('')
  const [envoiEnCours, setEnvoiEnCours] = useState(false)

  // 2. Faire disparaître le message de succès après 3 secondes
  useEffect(() => {
    if (!succes) return

    const timer = setTimeout(() => {
      setSucces(null)
    }, 3000)

    return () => clearTimeout(timer)
  }, [succes])

  // 3. Recharger les offres
  async function refreshStages() {
    try {
      setLoading(true)
      setError(null)

      const data = await getStages()
      setStages(data)

    } catch (err) {
      setError(err.message)

    } finally {
      setLoading(false)
    }
  }

  // 4. Charger les stages au démarrage
  useEffect(() => {
    refreshStages()
  }, [])

  // 5. Récupérer les villes sans répétition
  const villes = [
    ...new Set(stages.map((stage) => stage.ville))
  ]

  // 6. Recherche et filtrage des stages
  const filteredStages = stages.filter((stage) => {

    const correspondTitre = stage.titre
      .toLowerCase()
      .includes(recherche.toLowerCase())

    const correspondVille =
      villeFiltre === '' || stage.ville === villeFiltre

    return correspondTitre && correspondVille
  })

  // 7. Réinitialiser les filtres
  function handleReset() {
    setRecherche('')
    setVilleFiltre('')
  }

  // 8. Afficher les détails d'un stage
  async function handleVoirDetails(id) {
    try {
      setLoadingDetails(true)
      setError(null)
      setSucces(null)

      const data = await getStageById(id)

      setSelectedStage(data)
      setMessageCandidature('')

    } catch (err) {
      setError(err.message)

    } finally {
      setLoadingDetails(false)
    }
  }

  // 9. Envoyer une candidature
  async function handlePostuler() {

    if (!selectedStage || envoiEnCours) return

    try {
      setEnvoiEnCours(true)
      setError(null)
      setSucces(null)

      await createCandidature({
        stageId: selectedStage.id,
        message: messageCandidature
      })

      setSucces('Candidature envoyée avec succès !')
      setMessageCandidature('')

    } catch (err) {
      setError(err.message)

    } finally {
      setEnvoiEnCours(false)
    }
  }

  // 10. Fermer les détails
  function handleFermerDetails() {
    setSelectedStage(null)
    setMessageCandidature('')
    setError(null)
    setSucces(null)
  }

  // 11. Affichage de l'espace étudiant
  return (
    <div className="min-h-screen bg-gray-100">

      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* Profil et compétences */}
        <MonProfil />

        {/* Titre */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Liste des offres de stage
        </h1>

        {/* Message de succès */}
        {succes && (
          <div className="bg-green-100 text-green-800 p-3 rounded mb-4">
            {succes}
          </div>
        )}

        {/* Gestion des erreurs */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            Erreur : {error}
          </div>
        )}

        {/* Barre de recherche et filtre */}
        <div className="flex flex-col md:flex-row gap-3 mb-6">

          {/* Recherche par titre */}
          <input
            type="text"
            placeholder="Rechercher un stage..."
            value={recherche}
            onChange={(e) => setRecherche(e.target.value)}
            className="w-full md:flex-1 border border-gray-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* Filtre par ville */}
          <select
            value={villeFiltre}
            onChange={(e) => setVilleFiltre(e.target.value)}
            className="w-full md:w-64 border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="">
              Toutes les villes
            </option>

            {villes.map((ville, index) => (
              <option key={index} value={ville}>
                {ville}
              </option>
            ))}
          </select>

          {/* Bouton Réinitialiser */}
          <button
            onClick={handleReset}
            className="bg-violet-600 text-white px-5 py-3 rounded-lg hover:bg-violet-700 transition"
          >
            Réinitialiser
          </button>

        </div>

        {/* Chargement */}
        {loading && (
          <p className="text-center text-blue-600 py-8">
            Chargement des offres de stage...
          </p>
        )}

        {/* Nombre de résultats */}
        {!loading && (
          <p className="text-gray-600 mb-4">
            {filteredStages.length} résultat(s)
          </p>
        )}

        {/* Message si aucun résultat */}
        {!loading && filteredStages.length === 0 && (
          <p className="text-center text-gray-500 py-8">
            Aucune offre ne correspond à votre recherche.
          </p>
        )}

        {/* Grille des stages */}
        {!loading && filteredStages.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">

            {filteredStages.map((stage) => (
              <StageCard
                key={stage.id}
                stage={stage}
                onVoirDetails={handleVoirDetails}
              />
            ))}

          </div>
        )}

        {/* Chargement des détails */}
        {loadingDetails && (
          <p className="text-center text-blue-600 mt-4">
            Chargement des détails...
          </p>
        )}

      </main>

      {/* Fenêtre modale des détails */}
      {selectedStage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">

            {/* Titre du stage */}
            <h2 className="text-2xl font-bold text-pink-600 mb-4">
              {selectedStage.titre}
            </h2>

            {/* Informations */}
            <div className="space-y-3 text-gray-700">

              <p>
                <strong>ID :</strong> {selectedStage.id}
              </p>

              <p>
                <strong>Entreprise :</strong> {selectedStage.entreprise}
              </p>

              <p>
                <strong>Ville :</strong> {selectedStage.ville}
              </p>

              <p>
                <strong>Domaine :</strong> {selectedStage.domaine}
              </p>

              <p>
                <strong>Durée :</strong> {selectedStage.duree}
              </p>

              {/* Description */}
              <div>
                <strong>Description :</strong>
                <p className="mt-1 leading-relaxed">
                  {selectedStage.description}
                </p>
              </div>

              {/* Compétences */}
              <div>
                <strong>Compétences :</strong>

                <div className="flex flex-wrap gap-2 mt-2">
                  {(selectedStage.competences || '')
                    .split(',')
                    .map((competence) => competence.trim())
                    .filter(Boolean)
                    .map((competence, index) => (
                      <span
                        key={index}
                        className="bg-blue-100 text-blue-700 px-3 py-1 rounded-full text-sm"
                      >
                        {competence}
                      </span>
                    ))}
                </div>
              </div>

            </div>

            {/* Formulaire de candidature */}
            <div className="mt-6">

              <label className="block font-semibold mb-2">
                Message de motivation (facultatif)
              </label>

              <textarea
                value={messageCandidature}
                onChange={(e) => setMessageCandidature(e.target.value)}
                placeholder="Présentez brièvement votre motivation..."
                rows="4"
                className="w-full border rounded-lg px-3 py-2 outline-none focus:ring-2 focus:ring-blue-500"
              />

              <button
                onClick={handlePostuler}
                disabled={envoiEnCours}
                className="mt-3 bg-pink-600 hover:bg-pink-700 disabled:bg-gray-400 text-white px-5 py-2 rounded-lg transition"
              >
                {envoiEnCours ? 'Envoi en cours...' : 'Postuler'}
              </button>

              {/* Messages visibles dans la fenêtre */}
              {succes && (
                <p className="bg-green-100 text-green-800 p-3 rounded mt-3">
                  {succes}
                </p>
              )}

              {error && (
                <p className="bg-red-100 text-red-700 p-3 rounded mt-3">
                  Erreur : {error}
                </p>
              )}

            </div>

            {/* Bouton Fermer */}
            <div className="flex gap-3 mt-6">

              <button
                onClick={handleFermerDetails}
                className="bg-slate-600 text-white px-5 py-2 rounded-lg hover:bg-slate-700 transition"
              >
                Fermer
              </button>

            </div>

          </div>
        </div>
      )}

    </div>
  )
}

export default EspaceEtudiant