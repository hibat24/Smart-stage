
import { useState, useEffect } from 'react'

import { getCandidatures } from '../services/candidatureService'
import { getStages } from '../services/stageService'

function CandidaturesAdmin() {
  // États
  const [candidatures, setCandidatures] = useState([])
  const [stages, setStages] = useState([])

  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [stageError, setStageError] = useState(null)

  const [stageFiltre, setStageFiltre] = useState('')

  // Charger toutes les offres pour garder le filtre complet
  useEffect(() => {
    async function chargerStages() {
      try {
        const data = await getStages()
        setStages(data)
      } catch (err) {
        setStageError(err.message)
      }
    }

    chargerStages()
  }, [])

  // Charger les candidatures à chaque changement du filtre
  useEffect(() => {
    let actif = true

    async function chargerCandidatures() {
      try {
        setLoading(true)
        setError(null)

        const data = await getCandidatures(
          stageFiltre ? Number(stageFiltre) : undefined
        )

        if (actif) {
          setCandidatures(data)
        }
      } catch (err) {
        if (actif) {
          setError(err.message)
          setCandidatures([])
        }
      } finally {
        if (actif) {
          setLoading(false)
        }
      }
    }

    chargerCandidatures()

    return () => {
      actif = false
    }
  }, [stageFiltre])

  // Couleur du score
  function getScoreStyle(score) {
    if (score >= 70) {
      return 'bg-green-100 text-green-700'
    }

    if (score >= 40) {
      return 'bg-orange-100 text-orange-700'
    }

    return 'bg-red-100 text-red-700'
  }

  return (
    <div className="min-h-screen bg-gray-100">
      <main className="max-w-6xl mx-auto px-4 py-8">

        {/* Titre */}
        <h1 className="text-2xl font-bold text-gray-800 mb-2">
          Gestion des candidatures
        </h1>

        <p className="text-gray-600 mb-6">
          Candidatures classées par score décroissant
        </p>

        {/* Filtre par offre */}
        <div className="mb-6">
          <label className="block font-medium text-gray-700 mb-2">
            Filtrer par offre :
          </label>

          <select
            value={stageFiltre}
            onChange={(e) => setStageFiltre(e.target.value)}
            className="w-full md:w-96 border border-gray-300 rounded-lg px-4 py-3 bg-white"
          >
            <option value="">
              Toutes les offres
            </option>

            {stages.map((stage) => (
              <option key={stage.id} value={stage.id}>
                {stage.titre}
              </option>
            ))}
          </select>
        </div>

        {/* Erreurs */}
        {(error || stageError) && (
          <div className="bg-red-100 text-red-700 p-4 rounded-lg mb-6">
            Erreur : {error || stageError}
          </div>
        )}

        {/* Chargement */}
        {loading && (
          <p className="text-center text-blue-600 py-8">
            Chargement des candidatures...
          </p>
        )}

        {/* Nombre de candidatures */}
        {!loading && (
          <p className="text-gray-600 mb-4">
            {candidatures.length} candidature(s)
          </p>
        )}

        {/* Aucune candidature */}
        {!loading && !error && candidatures.length === 0 && (
          <div className="bg-white rounded-lg shadow p-8 text-center text-gray-500">
            Aucune candidature pour cette offre.
          </div>
        )}

        {/* Liste des candidatures */}
        {!loading && candidatures.length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">

            {candidatures.map((candidature) => {
              const matching = candidature.matching || {
                score: 0,
                communes: [],
                manquantes: [],
              }

              const score = matching.score ?? 0

              return (
                <div
                  key={candidature.id}
                  className="bg-white rounded-xl shadow p-5"
                >

                  {/* Offre et score */}
                  <div className="flex justify-between items-start gap-3 mb-4">
                    <h2 className="text-lg font-bold text-blue-600">
                      {candidature.stage?.titre || 'Offre inconnue'}
                    </h2>

                    <span
                      className={`shrink-0 px-3 py-1 rounded-full text-sm font-bold ${getScoreStyle(score)}`}
                    >
                      {score}% Match
                    </span>
                  </div>

                  {/* Informations étudiant */}
                  <div className="space-y-2 text-gray-700">
                    <p>
                      <strong>Étudiant :</strong>{' '}
                      {candidature.user?.nom || 'Nom indisponible'}
                    </p>

                    <p>
                      <strong>Email :</strong>{' '}
                      {candidature.user?.email || 'Email indisponible'}
                    </p>

                    <p>
                      <strong>Compétences :</strong>{' '}
                      {candidature.user?.skills || 'Non renseignées'}
                    </p>

                    <p>
                      <strong>Date :</strong>{' '}
                      {candidature.createdAt
                        ? new Date(candidature.createdAt).toLocaleDateString('fr-FR')
                        : 'Date indisponible'}
                    </p>
                  </div>

                  {/* Compétences communes */}
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Compétences communes :
                    </h3>

                    {matching.communes?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {matching.communes.map((competence) => (
                          <span
                            key={competence}
                            className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-sm"
                          >
                            {competence}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        Aucune compétence commune.
                      </p>
                    )}
                  </div>

                  {/* Compétences manquantes */}
                  <div className="mt-4">
                    <h3 className="font-semibold text-gray-800 mb-2">
                      Compétences manquantes :
                    </h3>

                    {matching.manquantes?.length > 0 ? (
                      <div className="flex flex-wrap gap-2">
                        {matching.manquantes.map((competence) => (
                          <span
                            key={competence}
                            className="bg-gray-200 text-gray-700 px-3 py-1 rounded-full text-sm"
                          >
                            {competence}
                          </span>
                        ))}
                      </div>
                    ) : (
                      <p className="text-sm text-gray-500">
                        Aucune compétence manquante.
                      </p>
                    )}
                  </div>

                  {/* Message de motivation */}
                  <div className="mt-4 border-t pt-4">
                    <strong className="text-gray-800">
                      Message de motivation :
                    </strong>

                    <p className="text-gray-600 mt-2 whitespace-pre-wrap">
                      {candidature.message || 'Aucun message fourni.'}
                    </p>
                  </div>

                </div>
              )
            })}

          </div>
        )}

      </main>
    </div>
  )
}

export default CandidaturesAdmin
