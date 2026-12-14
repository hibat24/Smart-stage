
import { useState, useEffect } from 'react'

import Header from './components/Header'
import StageCard from './components/StageCard'
import StageForm from './components/StageForm'

import {
  getStages,
  getStageById,
  deleteStage,
  createStage,
  updateStage
} from './services/stageService'

function App() {

  // 1. Déclaration des états
  const [stages, setStages] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  const [recherche, setRecherche] = useState('')
  const [villeFiltre, setVilleFiltre] = useState('')

  const [selectedStage, setSelectedStage] = useState(null)
  const [loadingDetails, setLoadingDetails] = useState(false)

  const [showForm, setShowForm] = useState(false)
  const [stageEnEdition, setStageEnEdition] = useState(null)

  // 2. Recharger les offres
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

  // 3. Charger les stages au démarrage
  useEffect(() => {
    refreshStages()
  }, [])

  // 4. Récupérer les villes sans répétition
  const villes = [
    ...new Set(stages.map((stage) => stage.ville))
  ]

  // 5. Recherche et filtrage des stages
  const filteredStages = stages.filter((stage) => {

    const correspondTitre = stage.titre
      .toLowerCase()
      .includes(recherche.toLowerCase())

    const correspondVille =
      villeFiltre === '' || stage.ville === villeFiltre

    return correspondTitre && correspondVille
  })

  // 6. Réinitialiser les filtres
  function handleReset() {
    setRecherche('')
    setVilleFiltre('')
  }

  // 7. Afficher les détails d'un stage
  async function handleVoirDetails(id) {
    try {
      setLoadingDetails(true)
      setError(null)

      const data = await getStageById(id)

      setSelectedStage(data)

    } catch (err) {
      setError(err.message)

    } finally {
      setLoadingDetails(false)
    }
  }

  // 8. Supprimer une offre
  async function handleDelete(id) {

    if (!window.confirm("Supprimer cette offre ?")) {
      return
    }

    try {
      setError(null)

      await deleteStage(id)
      await refreshStages()

      if (selectedStage && selectedStage.id === id) {
        setSelectedStage(null)
      }

    } catch (err) {
      setError(err.message)
    }
  }


async function handleSave(data) {
  try {
    setError(null)

    if (stageEnEdition) {
      // Modifier une offre existante
      await updateStage(stageEnEdition.id, data)
    } else {
      // Ajouter une nouvelle offre
      await createStage(data)
    }

    // Actualiser la liste
    await refreshStages()

    // Fermer le formulaire
    setShowForm(false)
    setStageEnEdition(null)

  } catch (err) {
    setError(err.message)
  }
}


  // 9. Fermer les détails
  function handleFermerDetails() {
    setSelectedStage(null)
  }

  // 10. Affichage de l'application
  return (
    <div className="min-h-screen bg-gray-100">

      {/* Header */}
      <Header />

      {/* Conteneur principal */}
      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* Titre */}
        <h1 className="text-2xl font-bold text-gray-800 mb-6">
          Liste des offres de stage
        </h1>
        <button
  onClick={() => {
    setStageEnEdition(null)
    setShowForm(true)
  }}
  className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700 mb-6"
>
  + Ajouter une offre
</button>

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
            className="bg-gray-600 text-white px-5 py-3 rounded-lg hover:bg-gray-700 transition"
          >
            Réinitialiser
          </button>

        </div>

        {/* Gestion des erreurs */}
        {error && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            Erreur : {error}
          </div>
        )}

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
      {showForm && (
  <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

    <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">

      <StageForm
        key={stageEnEdition?.id ?? 'new'}
        initialData={stageEnEdition}
        onSubmit={handleSave}
        onCancel={() => {
          setShowForm(false)
          setStageEnEdition(null)
        }}
      />

    </div>
  </div>
)}

      {/* Fenêtre modale des détails */}
      {selectedStage && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white rounded-xl shadow-xl p-6 max-w-lg w-full max-h-[90vh] overflow-y-auto">

            {/* Titre du stage */}
            <h2 className="text-2xl font-bold text-blue-600 mb-4">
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

              <div>
                <strong>Description :</strong>
                <p className="mt-1 leading-relaxed">
                  {selectedStage.description}
                </p>
              </div>

            </div>

            {/* Boutons Supprimer et Fermer */}

            <div className="flex flex-wrap gap-3 mt-6">

              {/* Bouton Modifier */}
              <button
                onClick={() => {
                  setStageEnEdition(selectedStage)
                  setSelectedStage(null)
                  setShowForm(true)
                }}
                className="bg-yellow-500 text-white px-5 py-2 rounded-lg hover:bg-yellow-600 transition"
              >
                Modifier
              </button>

              {/* Bouton Supprimer */}
              <button
                onClick={() => handleDelete(selectedStage.id)}
                className="bg-red-600 text-white px-5 py-2 rounded-lg hover:bg-red-700 transition"
              >
                Supprimer
              </button>

              {/* Bouton Fermer */}
              <button
                onClick={handleFermerDetails}
                className="bg-blue-600 text-white px-5 py-2 rounded-lg hover:bg-blue-700 transition"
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

export default App
